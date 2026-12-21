import { QueryClient } from '@tanstack/react-query';
import { isNotFoundError, isTimeoutError } from '@/shared/utils/errorMessage.ts';
import { MAX_RETRIES_CONNECTION, STALE_TIME_MS } from '@/application/constants.ts';

export function shouldRetry(failureCount: number, error: Error): boolean {
  if (isNotFoundError(error) || isTimeoutError(error)) return false;
  return failureCount < MAX_RETRIES_CONNECTION;
}

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: shouldRetry,
        // By default queries wait silently while offline; fail instead, so the user sees an error.
        networkMode: 'always',
        refetchOnReconnect: true,
        staleTime: STALE_TIME_MS,
        refetchOnWindowFocus: false,
      },
    },
  });
}
