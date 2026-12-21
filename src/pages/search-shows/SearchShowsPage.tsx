import {LoadingIndicator} from '@/shared/components/LoadingIndicator/LoadingIndicator';
import {ShowSearchInput} from '@/features/search-show/components/show-search-input/ShowSearchInput';
import {SearchResults} from '@/features/search-show/components/search-results/SearchResults';
import styles from './SearchShowsPage.module.scss';
import {useSearchQuery} from '@/features/search-show/hooks/useSearchQuery';
import {useShowSearch} from '@/features/search-show/hooks/useShowSearch';

export const SearchShowsPage = () => {
    const {query, setQuery} = useSearchQuery();
    const showsQuery = useShowSearch(query);

    return (
        <div className={styles.page}>
            <title>{query ? `${query} · TV Search` : 'TV Search'}</title>

            <section className={styles.hero}>
                <h1 className={styles.heading}>Find your next show</h1>
                <ShowSearchInput query={query} onSearch={setQuery}/>
            </section>

            <div className="container">
                <LoadingIndicator isLoading={showsQuery.isFetching}/>
                <SearchResults query={query} showsQuery={showsQuery}/>
            </div>
        </div>
    );
};

export default SearchShowsPage;