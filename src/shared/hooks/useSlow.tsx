import {useEffect, useState} from 'react';
import {SLOW_LOADING_THRESHOLD_MS} from "@/application/constants.ts";

export function useIsSlow(isLoading: boolean, thresholdMs = SLOW_LOADING_THRESHOLD_MS): boolean {
    const [isSlow, setIsSlow] = useState(false);
    useEffect(() => {
        if (!isLoading) return;
        const timeoutId = setTimeout(() => setIsSlow(true), thresholdMs);
        return () => {
            clearTimeout(timeoutId);
            setIsSlow(false);
        };
    }, [isLoading, thresholdMs]);
    return isLoading && isSlow;
}