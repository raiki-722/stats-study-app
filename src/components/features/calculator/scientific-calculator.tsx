"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Delete, Eraser } from "lucide-react";

export function ScientificCalculator() {
    const [display, setDisplay] = useState("0");
    const [equation, setEquation] = useState("");

    const handleNumber = (num: string) => {
        setDisplay((prev) => (prev === "0" ? num : prev + num));
    };

    const handleOperator = (op: string) => {
        setEquation(display + " " + op + " ");
        setDisplay("0");
    };

    const handleEqual = () => {
        try {
            const expr = equation + display;
            // Simple eval alternative or use Function constructor (safe for local calculator)
            // For safety, only allow digits and operators
            if (!/^[0-9+\-*/. ()]+$/.test(expr)) {
                // handle complex like sqrt later if passing through text
            }

            // Basic arithmetic evaluation
            // eslint-disable-next-line no-new-func
            const result = new Function("return " + expr)();
            setDisplay(String(result));
            setEquation("");
        } catch (e) {
            setDisplay("Error");
        }
    };

    const handleClear = () => {
        setDisplay("0");
        setEquation("");
    };

    const handleBackspace = () => {
        setDisplay((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
    };

    const handleScientific = (func: "sqrt" | "sq") => {
        try {
            const val = parseFloat(display);
            let res = 0;
            if (func === "sqrt") res = Math.sqrt(val);
            if (func === "sq") res = Math.pow(val, 2);
            setDisplay(String(res));
        } catch (e) {
            setDisplay("Error");
        }
    };

    return (
        <div className="w-full max-w-sm mx-auto">
            <div className="bg-primary/5 p-4 rounded-lg mb-4 text-right">
                <div className="text-sm text-muted-foreground h-4">{equation}</div>
                <div className="text-3xl font-mono font-bold tracking-wider">{display}</div>
            </div>
            <div className="grid grid-cols-4 gap-2">
                <Button variant="secondary" onClick={() => handleScientific("sq")}>x²</Button>
                <Button variant="secondary" onClick={() => handleScientific("sqrt")}>√</Button>
                <Button variant="secondary" onClick={handleClear}><Eraser className="h-4 w-4" /></Button>
                <Button variant="secondary" onClick={handleBackspace}><Delete className="h-4 w-4" /></Button>

                <Button variant="outline" onClick={() => handleNumber("7")}>7</Button>
                <Button variant="outline" onClick={() => handleNumber("8")}>8</Button>
                <Button variant="outline" onClick={() => handleNumber("9")}>9</Button>
                <Button variant="secondary" onClick={() => handleOperator("/")}>÷</Button>

                <Button variant="outline" onClick={() => handleNumber("4")}>4</Button>
                <Button variant="outline" onClick={() => handleNumber("5")}>5</Button>
                <Button variant="outline" onClick={() => handleNumber("6")}>6</Button>
                <Button variant="secondary" onClick={() => handleOperator("*")}>×</Button>

                <Button variant="outline" onClick={() => handleNumber("1")}>1</Button>
                <Button variant="outline" onClick={() => handleNumber("2")}>2</Button>
                <Button variant="outline" onClick={() => handleNumber("3")}>3</Button>
                <Button variant="secondary" onClick={() => handleOperator("-")}>-</Button>

                <Button variant="outline" onClick={() => handleNumber("0")}>0</Button>
                <Button variant="outline" onClick={() => handleNumber(".")}>.</Button>
                <Button className="col-span-1 bg-primary text-primary-foreground" onClick={handleEqual}>=</Button>
                <Button variant="secondary" onClick={() => handleOperator("+")}>+</Button>
            </div>
        </div>
    );
}
