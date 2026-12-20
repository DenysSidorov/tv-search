import { useLocation } from 'react-router';
import type { Show } from '@/api/types';
import { ShowCard } from '@/shared/components/ShowCard/ShowCard';
import styles from './ShowGrid.module.scss';

interface ShowGridProps {
  shows: Show[];
  isStale?: boolean;
}

export function ShowGrid({ shows, isStale = false }: ShowGridProps) {
  const location = useLocation();
  const backTo = location.pathname + location.search;

  return (
    <ul className={`${styles.grid} ${isStale ? styles.stale : ''}`} aria-busy={isStale}>
      {shows.map((show) => (
        <ShowCard key={show.id} show={show} backTo={backTo} />
      ))}
    </ul>
  );
}
