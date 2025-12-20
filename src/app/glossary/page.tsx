"use client";

import { useState } from "react";
import { glossaryTerms, GlossaryCategory, GlossaryTerm } from "@/lib/glossary-data";
import { MathText } from "@/components/ui/math-text";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Search, Home, BookOpen, Calculator, Sigma, BarChart2 } from "lucide-react";

const CATEGORIES: { id: GlossaryCategory; label: string; icon: React.ReactNode }[] = [
    { id: "descriptive", label: "記述統計", icon: <BarChart2 className="h-4 w-4" /> },
    { id: "probability", label: "確率・分布", icon: <Calculator className="h-4 w-4" /> },
    { id: "inference", label: "推測統計", icon: <Sigma className="h-4 w-4" /> },
];

export default function GlossaryPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<GlossaryCategory | "all">("all");

    // Filter Logic
    const filteredTerms = glossaryTerms.filter((term) => {
        const matchesCategory = selectedCategory === "all" || term.category === selectedCategory;
        const matchesSearch =
            term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
            term.definition.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Grouping for "All" view or just flat list?
    // Let's use a flat list but sorted or grouped if needed.
    // Given the small number, a flat grid is fine.

    return (
        <main className="flex min-h-screen flex-col items-center p-4 bg-background">
            <div className="w-full max-w-4xl space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">重要公式・用語集</h1>
                        <p className="text-muted-foreground">統計検定2級の必須知識をいつでも確認できます。</p>
                    </div>
                    <Button variant="outline" asChild>
                        <Link href="/"><Home className="mr-2 h-4 w-4" />ホームに戻る</Link>
                    </Button>
                </div>

                {/* Filters */}
                <Card>
                    <CardContent className="p-4 space-y-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="用語や定義を検索..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Button
                                variant={selectedCategory === "all" ? "default" : "outline"}
                                onClick={() => setSelectedCategory("all")}
                                size="sm"
                            >
                                すべて
                            </Button>
                            {CATEGORIES.map((cat) => (
                                <Button
                                    key={cat.id}
                                    variant={selectedCategory === cat.id ? "default" : "outline"}
                                    onClick={() => setSelectedCategory(cat.id)}
                                    size="sm"
                                    className="gap-2"
                                >
                                    {cat.icon}
                                    {cat.label}
                                </Button>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Terms Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredTerms.length > 0 ? (
                        filteredTerms.map((term) => (
                            <Card key={term.id} className="hover:border-primary/50 transition-colors">
                                <CardHeader className="pb-2">
                                    <div className="flex justify-between items-start gap-2">
                                        <CardTitle className="text-lg font-bold leading-tight">
                                            {term.term}
                                        </CardTitle>
                                        <Badge variant="secondary" className="text-xs shrink-0">
                                            {CATEGORIES.find(c => c.id === term.category)?.label || "その他"}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {term.definition}
                                    </p>
                                    {term.formula && (
                                        <div className="bg-secondary/30 p-3 rounded-md flex justify-center overflow-x-auto">
                                            <MathText text={term.formula} />
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12 text-muted-foreground">
                            条件に一致する用語は見つかりませんでした。
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
