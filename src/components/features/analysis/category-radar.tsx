"use client";

import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CategoryData {
    category: string;
    rate: number; // 0-100
    total: number;
}

interface CategoryRadarProps {
    data: CategoryData[];
}

export function CategoryRadar({ data }: CategoryRadarProps) {
    // Translate categories
    const formatCategory = (cat: string) => {
        const map: Record<string, string> = {
            descriptive: "記述統計",
            probability: "確率",
            inference: "推測統計",
            correlation: "相関",
            other: "その他",
        };
        return map[cat] || cat;
    };

    const chartData = data.map(d => ({
        ...d,
        subject: formatCategory(d.category),
        fullMark: 100,
    }));

    if (data.length === 0) {
        return <div className="text-center text-muted-foreground py-10">データがありません</div>;
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>分野別正答率</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                            <PolarGrid stroke="var(--border)" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: "var(--foreground)", fontSize: 12 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                            <Radar
                                name="正答率"
                                dataKey="rate"
                                stroke="var(--primary)"
                                fill="var(--primary)"
                                fillOpacity={0.3}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--card)', borderRadius: '8px', border: '1px solid var(--border)' }}
                                itemStyle={{ color: 'var(--foreground)' }}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
