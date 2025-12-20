import { useState, useEffect, useCallback } from "react";
import { getFromStorage, saveToStorage, STORAGE_KEYS } from "@/lib/storage";

export interface HistoryRecord {
    id: string; // UUID or timestamp
    questionId: string;
    isCorrect: boolean;
    timestamp: number;
    category?: string;
    isLucky?: boolean; // Added for review mode
}

export function useLearningHistory() {
    const [history, setHistory] = useState<HistoryRecord[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const data = getFromStorage<HistoryRecord[]>(STORAGE_KEYS.HISTORY, []);
        setHistory(data);
        setIsLoaded(true);
    }, []);

    const addRecord = useCallback((questionId: string, isCorrect: boolean, category?: string, isLucky?: boolean) => {
        const newRecord: HistoryRecord = {
            id: crypto.randomUUID(),
            questionId,
            isCorrect,
            timestamp: Date.now(),
            category,
            isLucky,
        };

        setHistory((prev) => {
            const updated = [...prev, newRecord];
            saveToStorage(STORAGE_KEYS.HISTORY, updated);
            return updated;
        });
    }, []);

    const getStats = useCallback(() => {
        const total = history.length;
        const correct = history.filter((r) => r.isCorrect).length;
        const rate = total === 0 ? 0 : (correct / total) * 100;
        return { total, correct, rate };
    }, [history]);

    const getCategoryStats = useCallback(() => {
        const stats: Record<string, { total: number; correct: number }> = {};

        // Use latest record for each question to calculate proficiency
        const latestRecords = new Map<string, HistoryRecord>();
        history.forEach(record => {
            const existing = latestRecords.get(record.questionId);
            if (!existing || record.timestamp > existing.timestamp) {
                latestRecords.set(record.questionId, record);
            }
        });

        latestRecords.forEach(record => {
            if (!record.category) return;
            if (!stats[record.category]) {
                stats[record.category] = { total: 0, correct: 0 };
            }
            stats[record.category].total++;
            if (record.isCorrect && !record.isLucky) {
                stats[record.category].correct++;
            }
        });

        // Convert to array suitable for Recharts
        // Ensure all main categories are present
        const categories = ["descriptive", "probability", "inference", "correlation"];
        const categoryLabels: Record<string, string> = {
            "descriptive": "記述統計",
            "probability": "確率・分布",
            "inference": "推測統計",
            "correlation": "相関・回帰",
        };

        return categories.map(cat => {
            const s = stats[cat] || { total: 0, correct: 0 };
            const rate = s.total === 0 ? 0 : (s.correct / s.total) * 100;
            return {
                subject: categoryLabels[cat] || cat,
                A: Math.round(rate), // Recharts RadarChart expects 'A' or similar for value
                fullMark: 100,
                total: s.total
            };
        });
    }, [history]);

    const getDailyStats = useCallback((days = 60) => {
        const now = new Date();
        const dailyCounts: Record<string, number> = {};

        // Initialize last 'days' days with 0
        for (let i = days - 1; i >= 0; i--) {
            const d = new Date(now);
            d.setDate(d.getDate() - i);
            const key = d.toISOString().split('T')[0]; // YYYY-MM-DD
            dailyCounts[key] = 0;
        }

        history.forEach(record => {
            const date = new Date(record.timestamp).toISOString().split('T')[0];
            if (dailyCounts.hasOwnProperty(date)) {
                dailyCounts[date]++;
            }
        });

        return Object.entries(dailyCounts).map(([date, count]) => ({
            date: date.slice(5), // MM-DD for display
            count,
            fullDate: date
        }));
    }, [history]);

    return { history, isLoaded, addRecord, getStats, getCategoryStats, getDailyStats };
}
