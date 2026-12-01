import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <span aria-hidden="true">✳</span>
      <p>Great stories start with curiosity.</p>
      <small>Popcorn is optional.</small>
    </footer>
  );
}
