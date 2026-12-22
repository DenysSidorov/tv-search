import { EmptyState } from '@/shared/components/EmptyState/EmptyState.tsx';
import { ButtonLink } from '@/shared/components/ButtonLink/ButtonLink.tsx';

export function ShowNotFound() {
  return (
    <>
      <title>Show not found · TV Search</title>
      <EmptyState
        title="Show not found"
        description="This show doesn't exist or the link is broken."
      >
        <ButtonLink to="/">Search shows</ButtonLink>
      </EmptyState>
    </>
  );
}
