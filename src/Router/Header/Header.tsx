import { Link } from "react-router-dom";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Link className={styles.brand} to="/">
          credits<span className={styles.brandDot}>✳</span>
        </Link>
        <nav className={styles.nav} aria-label="Основная навигация">
          <Link className={styles.link} to="/">
            Главная
          </Link>
          <Link className={styles.link} to="/favorites">
            Избранное
          </Link>
        </nav>
      </div>
      <span className={styles.tagline}>Every story has a beginning. 1</span>
    </header>
  );
}
