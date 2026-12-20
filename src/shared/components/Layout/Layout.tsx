import { Link, Outlet, ScrollRestoration } from 'react-router';
import styles from './Layout.module.scss';

export function Layout() {
  return (
    <div className={styles.layout}>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>

      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoMark} aria-hidden="true" />
            TV Search
          </Link>
        </div>
      </header>

      <main id="main-content" className={styles.main}>
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
