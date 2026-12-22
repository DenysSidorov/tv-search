import styles from './ShowDetailsSkeleton.module.scss';

export function ShowDetailsSkeleton() {
  return (
    <div>
      <p className="visually-hidden">Loading show details…</p>
      <div className={`container ${styles.content}`} aria-hidden="true">
        <div className={`skeleton ${styles.poster}`} />
        <div className={styles.info}>
          <div className={`skeleton ${styles.title}`} />
          <div className={`skeleton ${styles.line}`} />
          <div className={`skeleton ${styles.line}`} />
          <div className={`skeleton ${styles.paragraph}`} />
        </div>
      </div>
    </div>
  );
}
