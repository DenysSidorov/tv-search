import type { Show } from '@/api/types';
import DOMPurify from 'dompurify';
import { Poster } from '@/shared/components/Poster/Poster';
import { RatingBadge } from '@/shared/components/RatingBadge/RatingBadge';
import styles from './MainDescriptionShow.module.scss';
import clsx from 'clsx';

interface MainDescriptionShowProps {
  show: Show;
}

export function MainDescriptionShow({ show }: MainDescriptionShowProps) {
  const startYear = show.premiered?.slice(0, 4);
  const endYear = show.ended?.slice(0, 4);
  const runtime = show.runtime ?? show.averageRuntime;

  function getPeriod(): string {
    if (startYear && endYear && startYear !== endYear) {
      return `${startYear}–${endYear}`;
    } else if (startYear) {
      return `${startYear}`;
    }
    return '';
  }

  return (
    <section className={clsx('container', styles.hero)}>
      <Poster
        className={styles.poster}
        image={show.image}
        alt={`${show.name} poster`}
        eager
        large
      />

      <div className={styles.info}>
        <h1 className={styles.title}>{show.name}</h1>

        <p className={styles.meta}>
          <span>{getPeriod()}</span>
          {runtime ? <span>{runtime} min</span> : null}
        </p>

        {show.rating.average !== null && <RatingBadge rating={show.rating.average} />}

        {show.genres.length > 0 && (
          <ul className={styles.genres} aria-label="Genres">
            {show.genres.map((genre) => (
              <li key={genre} className={styles.genre}>
                {genre}
              </li>
            ))}
          </ul>
        )}

        {show.summary ? (
          <div
            className={styles.summary}
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(show.summary) }}
          />
        ) : (
          <p className={styles.summary}>No description available.</p>
        )}
      </div>
    </section>
  );
}
