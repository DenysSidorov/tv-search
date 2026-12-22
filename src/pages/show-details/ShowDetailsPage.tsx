import { useParams } from 'react-router';
import { ShowDetailsContent } from '@/features/show-details/components/show-details-content/ShowDetailsContent.tsx';
import { ShowNotFound } from '@/features/show-details/components/show-not-found/ShowNotFound.tsx';

export function ShowDetailsPage() {
  const showId = Number(useParams().showId);
  if (!Number.isInteger(showId) || showId <= 0) return <ShowNotFound />;
  return <ShowDetailsContent key={showId} showId={showId} />;
}
