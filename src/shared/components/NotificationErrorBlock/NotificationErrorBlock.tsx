import { ButtonLink } from '@/shared/components/ButtonLink/ButtonLink.tsx';
import { ErrorState } from '@/shared/components/ErrorState/ErrorState.tsx';

export function NotificationErrorBlock() {
  return (
    <ErrorState
      title="Something went wrong"
      message="An unexpected error occurred on this page. Reload it or go back to the search."
      onRetry={() => window.location.reload()}
    >
      <ButtonLink to="/" reloadDocument>
        Go to search
      </ButtonLink>
    </ErrorState>
  );
}
