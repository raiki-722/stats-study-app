"use client";

import { useState, useEffect, useCallback } from "react";
import { questions, Question } from "@/lib/questions";
import { QuizCard } from "@/components/features/quiz/quiz-card";
import { useLearningHistory } from "@/hooks/use-learning-history";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import Link from "next/link";
import { Loader2, Home, Timer, CheckCircle, XCircle, AlertCircle, Save } from "lucide-react";
import { Progress } from "@/components/ui/progress";

// Config
const EXAM_DURATION_SEC = 90 * 60; // 90 minutes
const QUESTION_COUNT = 35;
const PASS_SCORE = Math.ceil(QUESTION_COUNT * 0.6); // 60%

type ExamState = "idle" | "running" | "finished";
type AnswerRecord = {
    questionId: string;
    isCorrect: boolean;
    selectedOptionId?: string;
    isLucky: boolean;
    category: string;
};

export default function ExamPage() {
    const [examState, setExamState] = useState<ExamState>("idle");
    const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<AnswerRecord[]>([]);
    const [timeLeft, setTimeLeft] = useState(EXAM_DURATION_SEC);
    const [hasSaved, setHasSaved] = useState(false);

    const { addRecord } = useLearningHistory();

    // Timer Logic
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (examState === "running" && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        finishExam();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [examState, timeLeft]);

    const startExam = () => {
        // Randomly select 35 questions
        const shuffled = [...questions].sort(() => 0.5 - Math.random()).slice(0, QUESTION_COUNT);
        setCurrentQuestions(shuffled);
        setCurrentIndex(0);
        setAnswers([]);
        setTimeLeft(EXAM_DURATION_SEC);
        setHasSaved(false);
        setExamState("running");
    };

    const finishExam = useCallback(() => {
        setExamState("finished");
    }, []);

    const handleAnswer = (isCorrect: boolean, isLucky: boolean) => {
        const currentQ = currentQuestions[currentIndex];
        const newRecord: AnswerRecord = {
            questionId: currentQ.id,
            isCorrect,
            isLucky,
            category: currentQ.category
        };
        setAnswers(prev => [...prev, newRecord]);
    };

    const handleNext = () => {
        if (currentIndex < currentQuestions.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            finishExam();
        }
    };


    const handleSaveResults = () => {
        answers.forEach(ans => {
            addRecord(ans.questionId, ans.isCorrect, ans.category as any, ans.isLucky);
        });
        setHasSaved(true);
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const calculateScore = () => {
        return answers.filter(a => a.isCorrect).length;
    };

    // --- RENDER ---

    if (examState === "idle") {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
                <Card className="w-full max-w-lg mb-8">
                    <CardHeader className="text-center">
                        <CardTitle className="text-3xl font-bold mb-2">統計検定2級 模擬試験</CardTitle>
                        <CardDescription>本番同様の形式で実力をテストします。</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-2 gap-4 text-center">
                            <div className="p-4 bg-secondary/20 rounded-lg">
                                <div className="text-2xl font-bold">{QUESTION_COUNT}問</div>
                                <div className="text-sm text-muted-foreground">出題数</div>
                            </div>
                            <div className="p-4 bg-secondary/20 rounded-lg">
                                <div className="text-2xl font-bold">90分</div>
                                <div className="text-sm text-muted-foreground">制限時間</div>
                            </div>
                        </div>
                        <div className="space-y-2 text-sm text-muted-foreground">
                            <p>・全範囲からランダムに出題されます。</p>
                            <p>・試験中は正誤判定が表示されません。</p>
                            <p>・終了後にスコアと詳細レポートが表示されます。</p>
                            <p>・合格ラインは6割（{PASS_SCORE}点）以上です。</p>
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-3">
                        <Button className="w-full" size="lg" onClick={startExam}>
                            試験を開始する
                        </Button>
                        <Button variant="outline" className="w-full" asChild>
                            <Link href="/">ホームに戻る</Link>
                        </Button>
                    </CardFooter>
                </Card>
            </main>
        );
    }

    if (examState === "running") {
        const currentQuestion = currentQuestions[currentIndex];
        const progress = ((currentIndex) / QUESTION_COUNT) * 100;

        return (
            <main className="flex min-h-screen flex-col items-center p-4 bg-gray-50 dark:bg-gray-950">
                {/* Header for Timer & Progress */}
                <div className="w-full max-w-4xl mb-6 sticky top-0 z-50 bg-background/80 backdrop-blur-sm p-4 rounded-lg shadow-sm border">
                    <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2 font-mono text-xl font-bold text-primary">
                            <Timer className="h-5 w-5" />
                            {formatTime(timeLeft)}
                        </div>
                        <div className="text-sm font-medium">
                            Q.{currentIndex + 1} / {QUESTION_COUNT}
                        </div>
                    </div>
                    <Progress value={progress} className="h-2" />
                </div>

                <div className="w-full flex justify-center pb-20">
                    <QuizCard
                        key={currentQuestion.id}
                        question={currentQuestion}
                        onAnswer={handleAnswer}
                        onNext={handleNext}
                        showFeedback={false}
                    />
                </div>
            </main>
        );
    }

    // Exam Finished
    if (examState === "finished") {
        const score = calculateScore();
        const passed = score >= PASS_SCORE;

        return (
            <main className="flex min-h-screen flex-col items-center p-4 bg-background">
                <div className="w-full max-w-2xl space-y-6">
                    <Card className={`border-t-4 ${passed ? "border-t-green-500" : "border-t-red-500"}`}>
                        <CardHeader className="text-center pb-2">
                            <CardTitle className="text-2xl">試験結果</CardTitle>
                            <CardDescription>{new Date().toLocaleDateString()} 実施</CardDescription>
                        </CardHeader>
                        <CardContent className="text-center space-y-6">
                            <div className="space-y-2">
                                <div className="text-6xl font-extrabold tracking-tighter">
                                    {score} <span className="text-2xl text-muted-foreground font-normal">/ {QUESTION_COUNT}</span>
                                </div>
                                <div className={`text-xl font-bold ${passed ? "text-green-600" : "text-red-500"}`}>
                                    {passed ? "合格圏内！おめでとうございます！" : "あと少し！復習して苦手を克服しましょう。"}
                                </div>
                            </div>

                            {!hasSaved ? (
                                <Button onClick={handleSaveResults} size="lg" className="w-full gap-2">
                                    <Save className="h-4 w-4" /> 結果を学習履歴に保存する
                                </Button>
                            ) : (
                                <Button disabled variant="outline" className="w-full gap-2">
                                    <CheckCircle className="h-4 w-4" /> 保存しました
                                </Button>
                            )}

                            <div className="flex gap-4 pt-4">
                                <Button variant="outline" className="flex-1" onClick={startExam}>
                                    もう一度挑戦
                                </Button>
                                <Button variant="secondary" className="flex-1" asChild>
                                    <Link href="/">ホームに戻る</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>正答一覧</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {answers.map((ans, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                                        <div className="flex items-center gap-3">
                                            <div className="font-mono text-sm text-muted-foreground w-8">Q.{i + 1}</div>
                                            {ans.isCorrect ? (
                                                <CheckCircle className="h-5 w-5 text-green-500" />
                                            ) : (
                                                <XCircle className="h-5 w-5 text-red-500" />
                                            )}
                                            <div className="text-sm font-medium">
                                                {ans.category === 'descriptive' ? '記述' :
                                                    ans.category === 'probability' ? '確率' :
                                                        ans.category === 'inference' ? '推測' :
                                                            '相関'}
                                            </div>
                                        </div>
                                        {ans.isLucky && (
                                            <div className="flex items-center text-xs text-orange-500">
                                                <AlertCircle className="h-3 w-3 mr-1" />
                                                自信なし
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        );
    }
}
