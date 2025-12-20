"use client";

import { useLearningHistory } from "@/hooks/use-learning-history";
import { LearningRadarChart } from "@/components/features/dashboard/learning-radar-chart";
import { LearningHistoryChart } from "@/components/features/dashboard/learning-history-chart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Home, Trophy, Target, CalendarDays } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function DashboardPage() {
    const { getStats, getCategoryStats, getDailyStats } = useLearningHistory();
    const stats = getStats();

    // Default to 60 days as requested by user (avg study time for Grade 2)
    const [historyDays, setHistoryDays] = useState(60);

    const categoryStats = getCategoryStats();
    const dailyStats = getDailyStats(historyDays);
    const totalStudyCount = dailyStats.reduce((sum, day) => sum + day.count, 0);

    return (
        <main className="flex min-h-screen flex-col items-center p-4">
            <div className="w-full max-w-5xl mb-8 flex flex-col items-start space-y-4">
                <Button variant="ghost" size="sm" asChild>
                    <Link href="/"><Home className="mr-2 h-4 w-4" />ホームに戻る</Link>
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">学習ダッシュボード</h1>
                    <p className="text-muted-foreground">学習の進捗と苦手分野を確認しましょう。</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-5xl mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">総学習数 (全期間)</CardTitle>
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.total}問</div>
                        <p className="text-xs text-muted-foreground">正解数: {stats.correct}問</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">全体正答率</CardTitle>
                        <Target className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.rate.toFixed(1)}%</div>
                        <p className="text-xs text-muted-foreground">継続して維持しましょう</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">期間学習数 ({historyDays}日)</CardTitle>
                        <CalendarDays className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalStudyCount}問</div>
                        <p className="text-xs text-muted-foreground">直近の学習ボリューム</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-5xl">
                <LearningRadarChart data={categoryStats} />
                <div className="space-y-4">
                    <div className="flex justify-end space-x-2">
                        <Button
                            variant={historyDays === 7 ? "default" : "outline"}
                            size="sm"
                            onClick={() => setHistoryDays(7)}
                        >
                            1週間
                        </Button>
                        <Button
                            variant={historyDays === 60 ? "default" : "outline"}
                            size="sm"
                            onClick={() => setHistoryDays(60)}
                        >
                            60日(標準)
                        </Button>
                        <Button
                            variant={historyDays === 90 ? "default" : "outline"}
                            size="sm"
                            onClick={() => setHistoryDays(90)}
                        >
                            3ヶ月
                        </Button>
                    </div>
                    <LearningHistoryChart data={dailyStats} days={historyDays} />
                </div>
            </div>
        </main>
    );
}
