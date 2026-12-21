import { useSearchParams } from 'react-router';
import { SEARCH_PARAM } from '@/application/constants';

export function useSearchQuery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get(SEARCH_PARAM)?.trim() ?? '';

  const setQuery = (value: string) => {
    setSearchParams(
      (params) => {
        if (value) {
            params.set(SEARCH_PARAM, value);
        } else {
            params.delete(SEARCH_PARAM);
        }
        return params;
      },
      { replace: true },
    );
  };

  return { query, setQuery };
}
