import styles from './LoadingIndicator.module.scss';
import { useIsSlow } from '@/shared/hooks/useIsSlow.tsx';

interface LoadingIndicatorProps {
  isLoading: boolean;
}

export function LoadingIndicator({ isLoading }: LoadingIndicatorProps) {
  const isSlow = useIsSlow(isLoading);

  return (
    <>
      {isLoading && <div className={styles.progressBar} aria-hidden="true" />}
      <div role="status" aria-live="polite">
        {isSlow && (
          <p className={styles.slowMessage}>Still loading… Your internet connection seems slow.</p>
        )}
      </div>
    </>
  );
}
