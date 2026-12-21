import { useCallback, useEffect, useRef } from 'react';

export function useDebouncedCallback<T>(callback: (value: T) => void, delayMs: number) {
  const timeoutRef = useRef(0);

  const cancel = useCallback(() => window.clearTimeout(timeoutRef.current), []);

  useEffect(() => cancel, [cancel]);

  const run = (value: T) => {
    cancel();
    timeoutRef.current = window.setTimeout(() => callback(value), delayMs);
  };

  return { run, cancel };
}
