"use client";

import { useState, useEffect, useCallback } from "react";
import { getFromStorage, saveToStorage, STORAGE_KEYS } from "@/lib/storage";

export function useBookmarks() {
    const [bookmarks, setBookmarks] = useState<string[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const data = getFromStorage<string[]>(STORAGE_KEYS.BOOKMARKS, []);
        setBookmarks(data);
        setIsLoaded(true);
    }, []);

    const toggleBookmark = useCallback((questionId: string) => {
        setBookmarks((prev) => {
            const newBookmarks = prev.includes(questionId)
                ? prev.filter((id) => id !== questionId)
                : [...prev, questionId];

            saveToStorage(STORAGE_KEYS.BOOKMARKS, newBookmarks);
            return newBookmarks;
        });
    }, []);

    const isBookmarked = useCallback((questionId: string) => {
        return bookmarks.includes(questionId);
    }, [bookmarks]);

    return { bookmarks, isLoaded, toggleBookmark, isBookmarked };
}
