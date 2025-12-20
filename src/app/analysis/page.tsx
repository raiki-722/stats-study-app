"use client";

import { useLearningHistory } from "@/hooks/use-learning-history";
import { CategoryRadar } from "@/components/features/analysis/category-radar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Home, Loader2, AlertTriangle, UserCheck } from "lucide-react";
import { useMemo } from "react";

export default function AnalysisPage() {
    const { history, isLoaded } = useLearningHistory();

    const categoryStats = useMemo(() => {
        if (!history.length) return [];

        // Group by category
        const groups: Record<string, { correct: number; total: number }> = {};
        history.forEach(h => {
            const cat = h.category || "other";
            if (!groups[cat]) groups[cat] = { correct: 0, total: 0 };
            groups[cat].total++;
            if (h.isCorrect) groups[cat].correct++;
        });

        return Object.keys(groups).map(cat => ({
            category: cat,
            rate: Math.round((groups[cat].correct / groups[cat].total) * 100),
            total: groups[cat].total
        }));
    }, [history]);

    const weaknesses = categoryStats.filter(s => s.rate < 60 && s.total >= 1); // Less than 60% and attempted

    if (!isLoaded) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    return (
        <main className="flex min-h-screen flex-col items-center p-4">
            <div className="w-full max-w-2xl mb-6 flex justify-between items-center">
                <Button variant="ghost" size="sm" asChild>
                    <Link href="/"><Home className="mr-2 h-4 w-4" />ホーム</Link>
                </Button>
                <h1 className="text-xl font-bold">学習分析</h1>
            </div>

            <div className="w-full max-w-2xl space-y-6">
                {history.length === 0 ? (
                    <Card>
                        <CardContent className="pt-6 text-center text-muted-foreground">
                            まだ学習履歴がありません。<br />まずは演習問題を解いてみましょう。
                            <div className="mt-4">
                                <Button asChild>
                                    <Link href="/quiz">問題を解く</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">総学習数</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold">{history.length}<span className="text-sm font-normal text-muted-foreground ml-1">問</span></div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">全体正答率</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold">
                                        {history.length > 0 ? Math.round((history.filter(h => h.isCorrect).length / history.length) * 100) : 0}<span className="text-sm font-normal text-muted-foreground ml-1">%</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <CategoryRadar data={categoryStats} />

                        <Card className="border-red-500/20 bg-red-500/5">
                            <CardHeader>
                                <CardTitle className="flex items-center text-red-600 dark:text-red-400">
                                    <AlertTriangle className="mr-2 h-5 w-5" />
                                    苦手分野
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {weaknesses.length > 0 ? (
                                    <ul className="list-disc list-inside space-y-1">
                                        {weaknesses.map(w => (
                                            <li key={w.category}>
                                                <span className="font-medium capitalize">{w.category === 'descriptive' ? '記述統計' : w.category === 'probability' ? '確率' : w.category === 'inference' ? '推測統計' : w.category}</span>
                                                <span className="ml-2 text-sm text-muted-foreground">(正答率 {w.rate}%)</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="flex items-center text-green-600 dark:text-green-400">
                                        <UserCheck className="mr-2 h-5 w-5" />
                                        <span>現在、特に苦手な分野はありません！</span>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </>
                )}
            </div>
        </main>
    );
}
