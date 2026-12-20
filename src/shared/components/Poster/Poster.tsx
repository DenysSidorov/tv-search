import styles from './Poster.module.scss';

interface PosterProps {
  src: string | undefined;
  alt: string;
  eager?: boolean;
  className?: string;
}

export function Poster({ src, alt, eager = false, className }: PosterProps) {
  const classNames = [styles.poster, className].filter(Boolean).join(' ');

  if (!src) {
    const accessibilityProps = alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true };
    return (
      <div className={`${classNames} ${styles.placeholder}`} {...accessibilityProps}>
        <span aria-hidden="true">No image</span>
      </div>
    );
  }

  return (
    <img
      className={classNames}
      src={src}
      alt={alt}
      width={210}
      height={295}
      loading={eager ? 'eager' : 'lazy'}
    />
  );
}
