import type { UseQueryResult } from '@tanstack/react-query';
import type { Show } from '@/api/types.ts';
import { EmptyState } from '@/shared/components/EmptyState/EmptyState';
import { ErrorState } from '@/shared/components/ErrorState/ErrorState';
import { getErrorMessage } from '@/shared/utils/errorMessage';
import { SearchSuggestions } from '../suggestions/SearchSuggestions.tsx';
import { ShowGrid } from '../show-grid/ShowGrid.tsx';
import { ShowGridSkeleton } from '../skeketons/ShowGridSkeleton';
import styles from './SearchResults.module.scss';

interface SearchResultsProps {
  query: string;
  showsQuery: UseQueryResult<Show[]>;
}

export function SearchResults({ query, showsQuery }: SearchResultsProps) {
  const { data, isPending, isError, error, isPlaceholderData, refetch } = showsQuery;
  if (!query) {
    return (
      <EmptyState
        title="Start typing to search"
        description="Find any TV show by its title, or try one of these:"
      >
        <SearchSuggestions />
      </EmptyState>
    );
  }

  const hasOnlyStaleEmptyResults = isPlaceholderData && data.length === 0;
  if (isPending || hasOnlyStaleEmptyResults) return <ShowGridSkeleton />;

  if (isError) {
    return (
      <ErrorState
        title="Couldn't load search results"
        message={getErrorMessage(error)}
        onRetry={() => void refetch()}
      />
    );
  }

  if (data.length === 0) {
    return (
      <EmptyState
        title={`No shows found for “${query}”`}
        description="Check the spelling or try a different title."
      />
    );
  }

  return (
    <section aria-labelledby="results-heading">
      <h2 id="results-heading" className={styles.heading}>
        {data.length === 1 ? '1 result' : `${data.length} results`}
        {!isPlaceholderData && ` for “${query}”`}
      </h2>
      <ShowGrid shows={data} isStale={isPlaceholderData} />
    </section>
  );
}
