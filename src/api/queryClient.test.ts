import { describe, expect, it } from 'vitest';
import { createHttpError, createNetworkError, createTimeoutError } from '@/tests/errors.ts';
import { shouldRetry } from './queryClient';

describe('shouldRetry', () => {
  it('retries network errors a limited number of times', () => {
    const error = createNetworkError();

    expect(shouldRetry(0, error)).toBe(true);
    expect(shouldRetry(1, error)).toBe(true);
    expect(shouldRetry(2, error)).toBe(false);
  });

  it('does not retry a missing show', () => {
    expect(shouldRetry(0, createHttpError(404))).toBe(false);
  });

  it('does not retry a timeout, so a slow connection is not kept waiting', () => {
    expect(shouldRetry(0, createTimeoutError())).toBe(false);
  });
});
