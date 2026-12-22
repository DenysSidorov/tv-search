import type { Show } from '@/api/types';
import styles from './ShowFacts.module.scss';

interface ShowFactsProps {
  show: Show;
}

export function ShowFacts({ show }: ShowFactsProps) {
  const { days, time } = show.schedule;
  const schedule = [days.join(', '), time].filter(Boolean).join(' at ');

  const facts = [
    { label: 'Network', value: show.network?.name ?? show.webChannel?.name },
    { label: 'Schedule', value: schedule },
    { label: 'Language', value: show.language },
    { label: 'Status', value: show.status },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value));

  if (facts.length === 0 && !show.officialSite) return null;

  return (
    <section aria-labelledby="facts-heading">
      <h2 id="facts-heading" className={styles.heading}>
        Show info
      </h2>
      <dl className={styles.facts}>
        {facts.map(({ label, value }) => (
          <div key={label} className={styles.fact}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        {show.officialSite && (
          <div className={styles.fact}>
            <dt>Official site</dt>
            <dd>
              <a href={show.officialSite} target="_blank" rel="noreferrer">
                Visit website
              </a>
            </dd>
          </div>
        )}
      </dl>
    </section>
  );
}
