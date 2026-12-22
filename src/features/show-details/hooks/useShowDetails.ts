import { useQuery } from '@tanstack/react-query';
import { getShowDetails } from '@/api/api';

export function useShowDetails(showId: string) {
  return useQuery({
    queryKey: ['shows', 'details', showId],
    queryFn: ({ signal }) => getShowDetails(showId, signal),
  });
}
