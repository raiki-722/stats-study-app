"use client";

import { useState, useEffect } from "react";
import { questions, Question, Category } from "@/lib/questions";
import { QuizCard } from "@/components/features/quiz/quiz-card";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { Bookmark } from "lucide-react";
import { useLearningHistory } from "@/hooks/use-learning-history";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { Loader2, Home, BarChart2, BookOpen, Sigma, Calculator, RotateCcw } from "lucide-react";

// ...

export default function QuizPage() {
    const { addRecord, history } = useLearningHistory();
    const { bookmarks } = useBookmarks();

    const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);
    const [selectedCategory, setSelectedCategory] = useState<Category | "all" | "review" | "bookmark" | null>(null);
    const handleStart = (category: Category | "all" | "review" | "bookmark") => {
        let filtered: Question[] = [];

        if (category === "all") {
            filtered = [...questions];
        } else if (category === "review") {
            const reviewIds = history
                .filter(h => !h.isCorrect || h.isLucky)
                .map(h => h.questionId);
            filtered = questions.filter(q => reviewIds.includes(q.id));
        } else if (category === "bookmark") {
            filtered = questions.filter(q => bookmarks.includes(q.id));
        } else {
            filtered = questions.filter(q => q.category === category);
        }

        const shuffled = [...filtered].sort(() => 0.5 - Math.random());
        setCurrentQuestions(shuffled);
        setCurrentIndex(0);
        setIsFinished(false);
        setScore(0);
        setSelectedCategory(category);
    };

    const handleAnswer = (isCorrect: boolean, isLucky: boolean) => {
        if (isCorrect) setScore((prev) => prev + 1);
        addRecord(currentQuestions[currentIndex].id, isCorrect, currentQuestions[currentIndex].category, isLucky);
    };

    const handleNext = () => {
        if (currentIndex < currentQuestions.length - 1) {
            setCurrentIndex((prev) => prev + 1);
        } else {
            setIsFinished(true);
        }
    };

    // Category Selection View
    if (!selectedCategory) {
        const getCount = (cat: Category | "all") => {
            if (cat === "all") return questions.length;
            return questions.filter(q => q.category === cat).length;
        };

        const getReviewCount = () => {
            const latestRecords = new Map<string, typeof history[0]>();
            history.forEach(record => {
                const existing = latestRecords.get(record.questionId);
                if (!existing || record.timestamp > existing.timestamp) {
                    latestRecords.set(record.questionId, record);
                }
            });
            let count = 0;
            latestRecords.forEach(record => {
                if (!record.isCorrect || record.isLucky) count++;
            });
            return count;
        };

        const categories: { id: Category | "all" | "review" | "bookmark", label: string, icon: React.ReactNode, desc: string, count?: number }[] = [
            { id: "descriptive", label: "記述統計", icon: <BarChart2 className="h-6 w-6" />, desc: "データの代表値、散布度、箱ひげ図など", count: getCount("descriptive") },
            { id: "probability", label: "確率・分布", icon: <Calculator className="h-6 w-6" />, desc: "確率の計算、各種確率分布", count: getCount("probability") },
            { id: "inference", label: "推測統計", icon: <Sigma className="h-6 w-6" />, desc: "推定、検定、信頼区間", count: getCount("inference") },
            { id: "correlation", label: "相関・回帰", icon: <BarChart2 className="h-6 w-6" />, desc: "相関係数、回帰直線", count: getCount("correlation") },
            { id: "calculation", label: "計算・図表", icon: <Calculator className="h-6 w-6 text-indigo-500" />, desc: "計算問題とグラフ読み取り特化", count: getCount("calculation") },
            { id: "review", label: "復習モード", icon: <RotateCcw className="h-6 w-6" />, desc: "間違えた問題・自信がなかった問題を復習", count: getReviewCount() },
            { id: "bookmark", label: "あとで解く", icon: <Bookmark className="h-6 w-6" />, desc: "ブックマークした問題を重点的に学習", count: bookmarks.length },
            { id: "all", label: "全範囲 (ランダム)", icon: <BookOpen className="h-6 w-6" />, desc: "すべての範囲からランダムに出題", count: getCount("all") },
        ];


        return (
            <main className="flex min-h-screen flex-col items-center p-4">
                <div className="w-full max-w-2xl mb-8 flex flex-col items-center text-center space-y-4">
                    <Button variant="ghost" size="sm" asChild className="self-start">
                        <Link href="/"><Home className="mr-2 h-4 w-4" />ホームに戻る</Link>
                    </Button>
                    <h1 className="text-3xl font-bold tracking-tight">分野を選択</h1>
                    <p className="text-muted-foreground">重点的に学習したい分野を選んでください。</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl">
                    {categories.map((cat) => (
                        <Card
                            key={cat.id}
                            className={`transition-all cursor-pointer hover:shadow-md group ${cat.id === 'review' ? 'border-orange-200 dark:border-orange-800' :
                                cat.id === 'bookmark' ? 'border-yellow-200 dark:border-yellow-800' :
                                    'hover:border-primary/50'
                                }`}
                            onClick={() => handleStart(cat.id)}
                        >
                            <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                                <div className={`p-2 rounded-lg transition-colors ${cat.id === 'review' ? 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 group-hover:bg-orange-200' :
                                    cat.id === 'bookmark' ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400 group-hover:bg-yellow-200' :
                                        'bg-primary/10 text-primary group-hover:bg-primary/20'
                                    }`}>
                                    {cat.icon}
                                </div>
                                <div>
                                    <div className="flex items-baseline gap-2">
                                        <CardTitle className="text-lg">{cat.label}</CardTitle>
                                        <span className="text-sm text-muted-foreground">({cat.count}問)</span>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardDescription>{cat.desc}</CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </main>
        );
    }

    // Quiz View
    const currentQuestion = currentQuestions[currentIndex];

    if (!currentQuestion) {
        if (currentQuestions.length === 0 && selectedCategory) {
            return (
                <main className="flex min-h-screen flex-col items-center justify-center p-4">
                    <Card>
                        <CardContent className="pt-6 text-center">
                            <p className="mb-4 text-muted-foreground">
                                {selectedCategory === "review"
                                    ? "復習対象の問題がありません。素晴らしい！"
                                    : selectedCategory === "bookmark"
                                        ? "ブックマークされた問題はありません。"
                                        : "このカテゴリの問題はまだありません。"}
                            </p>
                            <Button onClick={() => setSelectedCategory(null)}>戻る</Button>
                        </CardContent>
                    </Card>
                </main>
            )
        }
        return (
            <div className="flex justify-center items-center min-h-screen">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    if (isFinished) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center p-4">
                <Card className="w-full max-w-md text-center">
                    <CardHeader>
                        <CardTitle>演習終了！</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="text-4xl font-bold text-primary">
                            {score} / {currentQuestions.length}
                        </div>
                        <p className="text-muted-foreground">
                            お疲れ様でした。学習履歴は保存されました。
                        </p>
                        <div className="flex flex-col gap-2">
                            <Button onClick={() => setSelectedCategory(null)} size="lg">
                                他の分野を選ぶ
                            </Button>
                            <Button asChild variant="outline">
                                <Link href="/">ホームに戻る</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </main>
        );
    }

    return (
        <main className="flex min-h-screen flex-col items-center p-4">
            <div className="w-full max-w-2xl mb-4 flex justify-between items-center">
                <Button variant="ghost" size="sm" onClick={() => setSelectedCategory(null)}>
                    <BookOpen className="mr-2 h-4 w-4" />分野一覧
                </Button>
                <div className="text-sm font-medium">
                    {selectedCategory === "review" && <span className="mr-2 text-orange-500 font-bold">復習モード</span>}
                    {selectedCategory === "bookmark" && <span className="mr-2 text-yellow-500 font-bold">ブックマーク</span>}
                    問題 {currentIndex + 1} / {currentQuestions.length}
                </div>
            </div>

            <div className="w-full flex justify-center">
                <QuizCard
                    key={currentQuestion.id}
                    question={currentQuestion}
                    onAnswer={handleAnswer}
                    onNext={handleNext}
                />
            </div>
        </main>
    );
}
