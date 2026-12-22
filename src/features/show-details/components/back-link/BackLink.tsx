import { useLocation } from 'react-router';
import { ButtonLink } from '@/shared/components/ButtonLink/ButtonLink.tsx';
import type { ShowDetailsNavigationState } from '@/shared/utils/navigationState.ts';

export function BackLink() {
  const location = useLocation();
  const backTo = (location.state as ShowDetailsNavigationState | null)?.backTo;

  return (
    <ButtonLink to={backTo ?? '/'}>
      <span aria-hidden="true">←</span> {backTo ? 'Back to results' : 'Search shows'}
    </ButtonLink>
  );
}
