"use client";

import React, { useMemo } from "react";
import katex from "katex";

interface MathTextProps {
    text: string;
    className?: string;
}

export function MathText({ text, className }: MathTextProps) {
    const parts = useMemo(() => {
        // Split by $...$ delimiters.
        // Note: This regex mimics basic split but keeping delimiters might be needed for easier parsing.
        // Simpler approach: split by `($[^$]+$)` and map.
        const regex = /(\$[^$]+\$)/g;
        return text.split(regex);
    }, [text]);

    return (
        <span className={className}>
            {parts.map((part, index) => {
                if (part.startsWith("$") && part.endsWith("$")) {
                    const formula = part.slice(1, -1);
                    try {
                        const html = katex.renderToString(formula, {
                            throwOnError: false,
                            displayMode: false, // Inline math by default
                        });
                        return (
                            <span
                                key={index}
                                dangerouslySetInnerHTML={{ __html: html }}
                            />
                        );
                    } catch (e) {
                        console.error("KaTeX error:", e);
                        return <span key={index} className="text-red-500">{part}</span>;
                    }
                }
                return <span key={index}>{part}</span>;
            })}
        </span>
    );
}
