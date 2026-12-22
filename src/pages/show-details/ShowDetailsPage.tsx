import { useParams } from 'react-router';
import { ShowDetailsContent } from '@/features/show-details/components/show-details-content/ShowDetailsContent.tsx';

export function ShowDetailsPage() {
  const { showId = '' } = useParams();
  return <ShowDetailsContent key={showId} showId={showId} />;
}