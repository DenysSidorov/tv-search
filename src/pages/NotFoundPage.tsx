import { ButtonLink } from '@/shared/components/ButtonLink/ButtonLink';
import { EmptyState } from '@/shared/components/EmptyState/EmptyState';

export function NotFoundPage() {
  return (
    <>
      <title>Page not found · TV Search</title>
      <EmptyState title="Page not found" description="This page doesn't exist.">
        <ButtonLink to="/">Go to search</ButtonLink>
      </EmptyState>
    </>
  );
}
