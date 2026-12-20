/** Passed with links to the details page, so "Back" can return to the same search. */
export interface ShowDetailsNavigationState {
  backTo?: string;
}

export function getShowPath(showId: number): string {
  return `/shows/${showId}`;
}
