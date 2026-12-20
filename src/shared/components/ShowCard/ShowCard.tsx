import { Link } from 'react-router';
import type { Show } from '@/api/types';
import { Poster } from '@/shared/components/Poster/Poster';
import { RatingBadge } from '@/shared/components/RatingBadge/RatingBadge';
import {
  getShowPath,
  type ShowDetailsNavigationState,
} from '@/features/show-details/navigationState';
import styles from './ShowCard.module.scss';

interface ShowCardProps {
  show: Show;
  backTo: string;
}

export function ShowCard({ show, backTo }: ShowCardProps) {
  const year = show.premiered?.slice(0, 4);
  const meta = [year, show.genres.slice(0, 2).join(', ')].filter(Boolean).join(' · ');
  const navigationState: ShowDetailsNavigationState = { backTo };

  return (
    <li className={styles.card}>
      <Link to={getShowPath(show.id)} state={navigationState} className={styles.link}>
        <div className={styles.posterWrapper}>
          <Poster src={show.image?.medium} alt="" />
          {show.rating.average !== null && (
            <RatingBadge className={styles.rating} rating={show.rating.average} />
          )}
        </div>
        <h3 className={styles.title}>{show.name}</h3>
        {meta && <p className={styles.meta}>{meta}</p>}
      </Link>
    </li>
  );
}
