import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { searchShows } from '@/api/tvmaze';

export function useShowSearch(query: string) {
  return useQuery({
    queryKey: ['shows', 'search', query],
    queryFn: ({ signal }) => searchShows(query, signal),
    enabled: query.length > 0,
    placeholderData: keepPreviousData,
  });
}
