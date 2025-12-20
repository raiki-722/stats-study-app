"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import { Calculator } from "lucide-react";
import { ScientificCalculator } from "./scientific-calculator";

export function CalculatorFloatButton() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button
                    className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-xl z-50 animate-in fade-in zoom-in duration-300"
                    size="icon"
                >
                    <Calculator className="h-6 w-6" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xs">
                <DialogTitle className="sr-only">関数電卓</DialogTitle>
                <ScientificCalculator />
            </DialogContent>
        </Dialog>
    );
}
