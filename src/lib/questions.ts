import { descriptiveQuestions } from "./data/descriptive";
import { probabilityQuestions } from "./data/probability";
import { inferenceQuestions } from "./data/inference";
import { correlationQuestions } from "./data/correlation";

import { calculationQuestions } from "./data/calculation";

export type Category = "descriptive" | "probability" | "inference" | "correlation" | "calculation" | "other";

export interface Option {
    id: string;
    text: string;
}

export interface Question {
    id: string;
    category: Category;
    title: string;
    statement: string;
    questionImage?: string; // Image to display with the question (e.g., chart, table)
    options: Option[];
    correctOptionId: string;
    explanation: string;
    explanationImage?: string; // Path to explanation image
    difficulty: 1 | 2 | 3;
}

// Combine all questions
export const questions: Question[] = [
    ...descriptiveQuestions,
    ...probabilityQuestions,
    ...inferenceQuestions,
    ...correlationQuestions,
    ...calculationQuestions
];
