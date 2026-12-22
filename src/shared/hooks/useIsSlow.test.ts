import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useIsSlow } from './useIsSlow.tsx';

describe('useIsSlow', () => {
  it('turns on after the threshold and resets when loading ends', async () => {
    const { result, rerender } = renderHook(({ isLoading }) => useIsSlow(isLoading, 50), {
      initialProps: { isLoading: true },
    });

    expect(result.current).toBe(false);
    await waitFor(() => expect(result.current).toBe(true));

    rerender({ isLoading: false });
    expect(result.current).toBe(false);
  });
});
