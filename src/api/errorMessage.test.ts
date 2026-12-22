import { describe, expect, it } from 'vitest';
import { createHttpError, createNetworkError, createTimeoutError } from '@/tests/errors.ts';
import { getErrorMessage } from './errorMessage.ts';

describe('getErrorMessage', () => {
  it('explains a server error', () => {
    const error = createHttpError(503);
    expect(getErrorMessage(error)).toMatch(/API is having problems/);
  });

  it('explains a timeout', () => {
    const error = createTimeoutError();
    expect(getErrorMessage(error)).toMatch(/connection may be slow/);
  });

  it('explains a failed connection', () => {
    const error = createNetworkError();
    expect(getErrorMessage(error)).toMatch(/check your internet connection/i);
  });

  it('explains an unknown error', () => {
    const error = new Error('boom');
    expect(getErrorMessage(error)).toMatch(/Something went wrong/);
  });
});
