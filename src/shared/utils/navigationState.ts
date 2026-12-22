export interface ShowDetailsNavigationState {
  backTo?: string;
}

export function getShowPath(showId: number): string {
  return `/shows/${showId}`;
}
