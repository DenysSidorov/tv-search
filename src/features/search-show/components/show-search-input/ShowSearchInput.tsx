import { useEffect, useRef } from 'react';
import { SEARCH_DEBOUNCE_MS } from '@/application/constants';
import { SearchInput } from '@/shared/components/SearchInput/SearchInput';
import { useDebouncedCallback } from './useDebouncedCallback';

interface ShowSearchInputProps {
  query: string;
  onSearch: (value: string) => void;
}

export function ShowSearchInput({ query, onSearch }: ShowSearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const debouncedSearch = useDebouncedCallback(onSearch, SEARCH_DEBOUNCE_MS);

  // url can be chnaged without typing in search input (back button, logo, links)
  useEffect(() => {
    const input = inputRef.current;
    if (input && input.value.trim() !== query) input.value = query;
  }, [query]);

  const handleSubmit = () => {
    debouncedSearch.cancel();
    onSearch(inputRef.current?.value.trim() ?? '');
  };

  return (
    <SearchInput
      ref={inputRef}
      label="Search TV shows"
      placeholder="Search by title, e.g. Breaking Bad"
      defaultValue={query}
      onChange={(event) => debouncedSearch.run(event.target.value.trim())}
      onSubmit={handleSubmit}
    />
  );
}
