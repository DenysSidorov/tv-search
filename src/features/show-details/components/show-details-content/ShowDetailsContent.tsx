import { ErrorState } from '@/shared/components/ErrorState/ErrorState';
import { LoadingIndicator } from '@/shared/components/LoadingIndicator/LoadingIndicator';
import { getErrorMessage, isNotFoundError } from '@/api/errorMessage.ts';
import { BackLink } from '@/features/show-details/components/back-link/BackLink.tsx';
import { CastList } from '@/features/show-details/components/cast-list/CastList.tsx';
import { ShowDetailsSkeleton } from '@/features/show-details/components/details-skeleton/ShowDetailsSkeleton.tsx';
import { ShowFacts } from '@/features/show-details/components/show-facts/ShowFacts.tsx';
import { ShowNotFound } from '@/features/show-details/components/show-not-found/ShowNotFound.tsx';
import { MainDescriptionShow } from '@/features/show-details/components/main-description/MainDescriptionShow';
import { useShowDetails } from '../../hooks/useShowDetails.ts';
import styles from './ShowDetailsContent.module.scss';

export function ShowDetailsContent({ showId }: { showId: number }) {
  const details = useShowDetails(showId);

  if (isNotFoundError(details.error)) return <ShowNotFound />;

  return (
    <div className={styles.page}>
      <div className={`container ${styles.toolbar}`}>
        <BackLink />
      </div>

      <div className="container">
        <LoadingIndicator isLoading={details.isFetching} />
      </div>

      {details.isPending && <ShowDetailsSkeleton />}

      {details.isError && (
        <div className="container">
          <ErrorState
            title="Couldn't load this show"
            message={getErrorMessage(details.error)}
            onRetry={() => void details.refetch()}
          />
        </div>
      )}

      {details.isSuccess && (
        <>
          <title>{`${details.data.name} · TV Search`}</title>
          <MainDescriptionShow show={details.data} />
          <div className={`container ${styles.sections}`}>
            <ShowFacts show={details.data} />
            <CastList cast={details.data._embedded?.cast ?? []} />
          </div>
        </>
      )}
    </div>
  );
}
