import { useEffect, useEffectEvent, useState } from 'react';
import { useSearchParams } from 'react-router';
import {SEARCH_DEBOUNCE_MS, SEARCH_PARAM} from "@/application/constants.ts";
import {useDebouncedValue} from "@/shared/hooks/useDebouncedValue.ts";

export function useSearchQuery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get(SEARCH_PARAM)?.trim() ?? '';

  const [inputValue, setInputValue] = useState(query);
  const [lastSeenQuery, setLastSeenQuery] = useState(query);

  if (query !== lastSeenQuery) {
    setLastSeenQuery(query);
    if (query !== trimInput(inputValue)) setInputValue(query);
  }

  const updateUrl = (value: string) => {
    if (value === query) return;
    setSearchParams(value ? { [SEARCH_PARAM]: value } : {}, { replace: true });
  };

  const onDebouncedInputChange = useEffectEvent(updateUrl);

  const debouncedInput = useDebouncedValue(trimInput(inputValue), SEARCH_DEBOUNCE_MS);
  useEffect(() => {
    onDebouncedInputChange(debouncedInput);
  }, [debouncedInput]);

  const submit = () => updateUrl(trimInput(inputValue));

  return { query, inputValue, setInputValue, submit };
}

function trimInput(value: string): string {
  return value.trim();
}
