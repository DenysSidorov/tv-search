import { Link, type LinkProps } from 'react-router';
import clsx from 'clsx';
import styles from './ButtonLink.module.scss';

export function ButtonLink({ className, ...props }: LinkProps) {
  return <Link className={clsx(styles.buttonLink, className)} {...props} />;
}
