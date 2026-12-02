import { useEffect } from "react";
import styles from "./Toast.module.css";

const icons = { error: "!", success: "✓", info: "i" };

export interface NotificationOptions {
  message: string;
  duration?: number;
  view?: "error" | "success" | "info";
}

interface Props extends NotificationOptions {
  id: number;
  onClose: (id: number) => void;
}

export function Toast({
  message,
  view = "info",
  duration = 5000,
  id,
  onClose,
}: Props) {
  useEffect(() => {
    if (duration <= 0) return;
    const timer = window.setTimeout(() => onClose(id), duration);
    return () => window.clearTimeout(timer);
  }, [duration, id, onClose]);

  return (
    <div className={styles.toast} data-view={view}>
      <span className={styles.icon} aria-hidden="true">
        {icons[view]}
      </span>
      <p
        className={styles.message}
        role={view === "error" ? "alert" : "status"}
        aria-atomic="true"
      >
        {message}
      </p>
      <button
        type="button"
        className={styles.close}
        onClick={() => onClose(id)}
        aria-label="Закрыть уведомление"
        title="Закрыть уведомление"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="m6 6 12 12M18 6 6 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
