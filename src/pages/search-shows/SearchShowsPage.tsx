import {LoadingIndicator} from '@/shared/components/LoadingIndicator/LoadingIndicator';
import {SearchInput} from '@/shared/components/SearchInput/SearchInput.tsx';
import {SearchResults} from '@/features/search-show/components/search-results/SearchResults';
import styles from './SearchShowsPage.module.scss';
import {useSearchQuery} from '@/features/search-show/hooks/useSearchQuery';
import {useShowSearch} from '@/features/search-show/hooks/useShowSearch';

export const SearchShowsPage = () => {
    const {query, inputValue, setInputValue, submit} = useSearchQuery();
    const search = useShowSearch(query);


    return (
        <div className={styles.page}>
            <title>{query ? `${query} · TV Search` : 'TV Search'}</title>

            <section className={styles.hero}>
                <h1 className={styles.heading}>Find your next show</h1>
                <SearchInput
                    value={inputValue}
                    onChange={setInputValue}
                    onSubmit={submit}
                    placeholder='Search by title, e.g. Breaking Bad'
                    label='Search TV shows'
                />
            </section>

            <div className="container">
                <LoadingIndicator isLoading={search.isFetching}/>
                <SearchResults query={query} search={search}/>
            </div>
        </div>
    );
};

export default SearchShowsPage;