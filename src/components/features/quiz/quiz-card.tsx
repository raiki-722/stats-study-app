"use client";

import { useState, useEffect } from "react";
import { Question } from "@/lib/questions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MathText } from "@/components/ui/math-text";
import { CheckCircle, XCircle } from "lucide-react";

interface QuizCardProps {
    question: Question;
    onNext?: () => void;
    onAnswer?: (isCorrect: boolean, isLucky: boolean) => void;
    showFeedback?: boolean;
}

import { useBookmarks } from "@/hooks/use-bookmarks";
import { Star } from "lucide-react";

// ... existing imports

export function QuizCard({ question, onNext, onAnswer, showFeedback = true }: QuizCardProps) {
    const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [shuffledOptions, setShuffledOptions] = useState(question.options);
    const [isLucky, setIsLucky] = useState(false);

    const { isBookmarked, toggleBookmark } = useBookmarks();
    const bookmarked = isBookmarked(question.id);

    // Shuffle options and reset state when question changes
    useEffect(() => {
        const shuffled = [...question.options].sort(() => 0.5 - Math.random());
        setShuffledOptions(shuffled);
        setSelectedOptionId(null);
        setIsSubmitted(false);
        setIsLucky(false);
    }, [question]);

    const isCorrect = selectedOptionId === question.correctOptionId;

    const handleSubmit = () => {
        if (selectedOptionId) {
            setIsSubmitted(true);
            onAnswer?.(isCorrect, isLucky);
        }
    };

    return (
        <Card className="w-full max-w-2xl mx-auto shadow-lg relative">
            <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-10 text-yellow-500 hover:text-yellow-600 hover:bg-transparent"
                onClick={() => toggleBookmark(question.id)}
                title={bookmarked ? "ブックマークを解除" : "あとで解く"}
            >
                <Star className={`h-6 w-6 ${bookmarked ? "fill-current" : ""}`} />
            </Button>
            <CardHeader>
                <div className="flex justify-between items-center mb-2 pr-8">
                    <span className="text-sm font-medium text-muted-foreground uppercase">
                        {question.category === "descriptive" && "記述統計"}
                        {question.category === "probability" && "確率・分布"}
                        {question.category === "inference" && "推測統計"}
                        {question.category === "correlation" && "相関・回帰"}
                        {question.category === "calculation" && "計算・図表"}
                        {question.category === "other" && "その他"}
                    </span>
                    <span className="text-xs px-2 py-1 bg-secondary rounded-full">Lv.{question.difficulty}</span>
                </div>
                <CardTitle>
                    {isSubmitted ? question.title : "問題"}
                </CardTitle>
                <CardDescription>
                    <div className="mt-4 text-base text-foreground leading-relaxed">
                        <MathText text={question.statement} />
                        {question.questionImage && (
                            <div className="mt-4 flex justify-center">
                                <img
                                    src={question.questionImage}
                                    alt="問題図版"
                                    className="rounded-lg border shadow-sm max-w-full h-auto object-contain bg-white p-2"
                                />
                            </div>
                        )}
                    </div>
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {shuffledOptions.map((option, index) => {
                        const isSelected = selectedOptionId === option.id;
                        let variant: "outline" | "default" | "secondary" | "destructive" = "outline";

                        if (isSubmitted) {
                            if (showFeedback) {
                                if (option.id === question.correctOptionId) {
                                    variant = "default"; // Correct answer
                                } else if (isSelected && !isCorrect) {
                                    variant = "destructive"; // Wrong selection
                                } else {
                                    variant = "secondary"; // Others
                                }
                            } else {
                                // Exam mode: just highlight selected
                                variant = isSelected ? "default" : "outline";
                            }
                        } else {
                            variant = isSelected ? "default" : "outline";
                        }

                        return (
                            <Button
                                key={option.id}
                                variant={variant}
                                className={`w-full justify-start text-left h-auto py-4 px-4 ${isSubmitted ? 'cursor-default pointer-events-none' : ''}`}
                                onClick={() => !isSubmitted && setSelectedOptionId(option.id)}
                            >
                                <span className="font-bold mr-4 w-6">{String.fromCharCode(65 + index)}.</span>
                                <MathText text={option.text} />
                                {isSubmitted && showFeedback && option.id === question.correctOptionId && (
                                    <CheckCircle className="ml-auto h-5 w-5 text-green-500" />
                                )}
                                {isSubmitted && showFeedback && isSelected && !isCorrect && (
                                    <XCircle className="ml-auto h-5 w-5 text-red-500" />
                                )}
                            </Button>
                        );
                    })}
                </div>
            </CardContent>
            <CardFooter className="flex flex-col items-stretch gap-4">
                {!isSubmitted ? (
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                id="lucky-guess"
                                checked={isLucky}
                                onChange={(e) => setIsLucky(e.target.checked)}
                                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                            <label
                                htmlFor="lucky-guess"
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer select-none"
                            >
                                自信がない / たまたま正解（復習対象にする）
                            </label>
                        </div>
                        <Button
                            className="w-full"
                            size="lg"
                            disabled={!selectedOptionId}
                            onClick={handleSubmit}
                        >
                            回答する
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-4 w-full animate-in fade-in slide-in-from-bottom-2">
                        {showFeedback ? (
                            <div className={`p-4 rounded-md border ${isCorrect ? 'bg-green-500/10 border-green-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
                                <h4 className={`font-bold mb-2 flex items-center ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                    {isCorrect ? <><CheckCircle className="mr-2 h-5 w-5" /> 正解！</> : <><XCircle className="mr-2 h-5 w-5" /> 不正解...</>}
                                </h4>
                                <div className="text-sm">
                                    <div className="mb-2 font-medium text-muted-foreground">
                                        {question.title}
                                    </div>
                                    <span className="font-semibold block mb-1">解説</span>
                                    <MathText text={question.explanation} className="leading-relaxed" />
                                    {question.explanationImage && (
                                        <div className="mt-4 flex justify-center">
                                            <img
                                                src={question.explanationImage}
                                                alt="解説図解"
                                                className="rounded-lg border shadow-sm max-w-full h-auto object-contain bg-white p-2"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="p-4 rounded-md border bg-secondary/50 text-center text-muted-foreground">
                                回答を記録しました。
                            </div>
                        )}
                        {onNext && (
                            <Button className="w-full" size="lg" onClick={onNext}>
                                {showFeedback ? "次の問題へ" : "次へ進む"}
                            </Button>
                        )}
                    </div>
                )}
            </CardFooter>
        </Card>
    );
}
