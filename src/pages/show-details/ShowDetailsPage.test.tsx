import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getShowDetails } from '@/api/api.ts';
import { createHttpError } from '@/tests/errors.ts';
import { createShow } from '@/tests/fixtures.ts';
import { renderApp } from '@/tests/renderApp.tsx';

vi.mock('@/api/api');
const getShowDetailsMock = vi.mocked(getShowDetails);

describe('ShowDetailsPage', () => {
  beforeEach(() => {
    getShowDetailsMock.mockReset();
  });

  it('loads the show from a direct link', async () => {
    getShowDetailsMock.mockResolvedValue(createShow());
    renderApp('/shows/1');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Under the Dome' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Mike Vogel')).toBeInTheDocument();
    expect(screen.getByText('CBS')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Search shows/ })).toHaveAttribute('href', '/');
    expect(getShowDetailsMock).toHaveBeenCalledWith(1, expect.any(AbortSignal));
  });

  it('renders the summary without unsafe HTML', async () => {
    getShowDetailsMock.mockResolvedValue(
      createShow({ summary: '<p>Safe text</p><img src="" alt="">' }),
    );
    const { container } = renderApp('/shows/1');

    expect(await screen.findByText('Safe text')).toBeInTheDocument();
    expect(container.querySelector('[onerror]')).toBeNull();
  });

  it('shows "not found" for an unknown show', async () => {
    getShowDetailsMock.mockRejectedValue(createHttpError(404));
    renderApp('/shows/999999');

    expect(await screen.findByRole('heading', { name: 'Show not found' })).toBeInTheDocument();
  });

  it('shows "not found" for an invalid id without calling the API', () => {
    renderApp('/shows/69044d');

    expect(screen.getByRole('heading', { name: 'Show not found' })).toBeInTheDocument();
    expect(getShowDetailsMock).not.toHaveBeenCalled();
  });
});
