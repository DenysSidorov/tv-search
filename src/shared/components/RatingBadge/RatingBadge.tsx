import styles from './RatingBadge.module.scss';
import clsx from "clsx";

interface RatingBadgeProps {
  rating: number;
  className?: string;
}

export function RatingBadge({ rating, className }: RatingBadgeProps) {
  return (
    <span className={clsx(styles.ratingBadge, className)}>
      <span className="visually-hidden">Rating: </span>
      <span aria-hidden="true">★ </span>
      {rating.toFixed(1)}
      <span className="visually-hidden"> out of 10</span>
    </span>
  );
}
