import gridStyles from '../show-grid/ShowGrid.module.scss';
import styles from './ShowGridSkeleton.module.scss';

const PLACEHOLDER_COUNT = 10;

export function ShowGridSkeleton() {
  return (
    <div>
      <p className="visually-hidden">Loading shows…</p>
      <ul className={gridStyles.grid} aria-hidden="true">
        {Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => (
          <li key={index} className={styles.card}>
            <div className={`skeleton ${styles.poster}`} />
            <div className={`skeleton ${styles.title}`} />
            <div className={`skeleton ${styles.meta}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
