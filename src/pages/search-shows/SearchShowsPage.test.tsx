import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { searchShows } from '@/api/api.ts';
import { createNetworkError } from '@/tests/errors.ts';
import { createShow } from '@/tests/fixtures.ts';
import { renderApp } from '@/tests/renderApp.tsx';

vi.mock('@/api/api');
const searchShowsMock = vi.mocked(searchShows);

describe('SearchShowsPage', () => {
  beforeEach(() => {
    searchShowsMock.mockReset();
  });

  it('suggests searches before anything is typed', () => {
    renderApp('/');

    expect(screen.getByRole('heading', { name: 'Start typing to search' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Breaking Bad' })).toBeInTheDocument();
    expect(searchShowsMock).not.toHaveBeenCalled();
  });

  it('searches while typing and keeps the query in the URL', async () => {
    searchShowsMock.mockResolvedValue([createShow({ name: 'Lost' })]);
    const { router } = renderApp('/');

    await userEvent.type(screen.getByRole('searchbox'), 'lost');

    expect(await screen.findByRole('link', { name: /Lost/ })).toBeInTheDocument();
    expect(router.state.location.search).toBe('?q=lost');
    expect(searchShowsMock).toHaveBeenCalledTimes(1);
  });

  it('restores the search from a shared link', async () => {
    searchShowsMock.mockResolvedValue([createShow({ id: 1 }), createShow({ id: 2 })]);
    renderApp('/?q=dome');

    expect(
      await screen.findByRole('heading', { name: '2 results for “dome”' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('searchbox')).toHaveValue('dome');
  });

  it('tells the user when nothing is found', async () => {
    searchShowsMock.mockResolvedValue([]);
    renderApp('/?q=zzzz');

    expect(
      await screen.findByRole('heading', { name: 'No shows found for “zzzz”' }),
    ).toBeInTheDocument();
  });

  it('shows an error with a working retry button', async () => {
    searchShowsMock.mockRejectedValueOnce(createNetworkError());
    searchShowsMock.mockResolvedValueOnce([createShow({ name: 'Lost' })]);
    renderApp('/?q=lost');

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/check your internet connection/i);

    await userEvent.click(within(alert).getByRole('button', { name: 'Try again' }));

    expect(await screen.findByRole('link', { name: /Lost/ })).toBeInTheDocument();
  });
});
