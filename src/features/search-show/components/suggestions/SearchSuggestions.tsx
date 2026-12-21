import { createSearchParams } from 'react-router';
import { ButtonLink } from '@/shared/components/ButtonLink/ButtonLink';
import styles from './SearchSuggestions.module.scss';
import { SEARCH_PARAM, SUGGESTED_QUERIES } from '@/application/constants.ts';

export function SearchSuggestions() {
  return (
    <ul className={styles.list} aria-label="Example searches">
      {SUGGESTED_QUERIES.map((query) => (
        <li key={query}>
          <ButtonLink
            to={{ pathname: '/', search: createSearchParams({ [SEARCH_PARAM]: query }).toString() }}
          >
            {query}
          </ButtonLink>
        </li>
      ))}
    </ul>
  );
}
