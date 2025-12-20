"use client";

import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface LearningRadarChartProps {
    data: {
        subject: string;
        A: number; // Score percentage
        fullMark: number;
        total: number;
    }[];
}

export function LearningRadarChart({ data }: LearningRadarChartProps) {
    return (
        <Card className="col-span-1">
            <CardHeader>
                <CardTitle>分野別正答率</CardTitle>
                <CardDescription>直近の回答に基づく各分野の理解度</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                            <PolarGrid />
                            <PolarAngleAxis
                                dataKey="subject"
                                tick={{ fill: 'currentColor', fontSize: 12 }}
                            />
                            <PolarRadiusAxis
                                angle={30}
                                domain={[0, 100]}
                                tick={{ fill: 'currentColor', fontSize: 10 }}
                            />
                            <Radar
                                name="正答率 (%)"
                                dataKey="A"
                                stroke="#8884d8"
                                fill="#8884d8"
                                fillOpacity={0.6}
                            />
                            <Legend />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
