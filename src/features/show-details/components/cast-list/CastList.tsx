import type { CastMember } from '@/api/types';
import { Poster } from '@/shared/components/Poster/Poster';
import styles from './CastList.module.scss';

const MAX_CAST_MEMBERS = 20;

interface CastListProps {
  cast: CastMember[];
}

export function CastList({ cast }: CastListProps) {
  if (cast.length === 0) return null;

  return (
    <section aria-labelledby="cast-heading">
      <h2 id="cast-heading" className={styles.heading}>
        Cast
      </h2>
      <ul className={styles.list}>
        {cast.slice(0, MAX_CAST_MEMBERS).map(({ person, character }) => (
          <li key={`${person.id}-${character.id}`} className={styles.member}>
            <Poster src={person.image?.medium} alt="" className={styles.photo} />
            <p className={styles.name}>{person.name}</p>
            <p className={styles.character}>{character.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
