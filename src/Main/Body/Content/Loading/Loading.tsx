import classNames from "classnames";
import styles from "./Loading.module.css";

export function Loading() {
  return (
    <>
      <p className={styles.srOnly} role="status">
        Loading search results
      </p>
      <div className={styles.grid} aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className={styles.movie}>
            <div className={classNames(styles.poster, styles.skeleton)} />
            <div className={styles.movieBody}>
              <div
                className={classNames(styles.skeleton, styles.skeletonTitle)}
              />
              <div
                className={classNames(styles.skeleton, styles.skeletonMeta)}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
