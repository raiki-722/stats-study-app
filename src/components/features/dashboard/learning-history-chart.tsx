"use client";

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface LearningHistoryChartProps {
    data: {
        date: string;
        count: number;
        fullDate: string;
    }[];
    days: number;
}

export function LearningHistoryChart({ data, days }: LearningHistoryChartProps) {
    return (
        <Card className="col-span-1">
            <CardHeader>
                <CardTitle>学習量の推移</CardTitle>
                <CardDescription>過去{days}日間の学習した問題数</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                                dataKey="date"
                                tick={{ fontSize: 12 }}
                                interval={days > 14 ? 6 : 0} // Reduce ticks for long durations
                            />
                            <YAxis allowDecimals={false} />
                            <Tooltip
                                labelFormatter={(label, payload) => {
                                    if (payload && payload.length > 0 && payload[0].payload) {
                                        return payload[0].payload.fullDate;
                                    }
                                    return label;
                                }}
                            />
                            <Bar dataKey="count" fill="#3b82f6" name="回答数" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
