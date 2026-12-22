import clsx from 'clsx';
import styles from './Poster.module.scss';
import type { Image } from '@/api/types.ts';

interface PosterProps {
  image: Image | null;
  alt: string;
  eager?: boolean;
  className?: string;
  large?: boolean;
}

export function Poster({ image, alt, large = false, eager = false, className }: PosterProps) {
  if (!image) {
    const accessibilityProps = alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true };
    return (
      <div className={clsx(styles.poster, styles.placeholder, className)} {...accessibilityProps}>
        <span aria-hidden="true">No image</span>
      </div>
    );
  }

  return (
    <picture className={clsx(styles.picture, className)}>
      {large && <source media="(min-width: 900px)" srcSet={image.original} />}
      <img
        className={styles.poster}
        src={image.medium}
        alt={alt}
        width={210}
        height={295}
        loading={eager ? 'eager' : 'lazy'}
      />
    </picture>
  );
}
