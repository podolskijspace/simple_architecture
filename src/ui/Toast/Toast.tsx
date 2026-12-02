import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./Toast.module.css";

const icons = { error: "!", success: "✓", info: "i" };

interface Props {
  message: string;
  duration?: number;
  variant?: "error" | "success" | "info";
}

export function Toast({ message, variant = "info", duration = 5000 }: Props) {
  const [isOpen, setIsOpen] = useState(true);
  useEffect(() => {
    setIsOpen(true);
    if (!message || duration <= 0) return;
    const timer = window.setTimeout(() => setIsOpen(false), duration);
    return () => window.clearTimeout(timer);
  }, [message, variant, duration]);

  if (!message || !isOpen) return null;

  return createPortal(
    <div className={styles.toast} data-variant={variant}>
      <span className={styles.icon} aria-hidden="true">
        {icons[variant]}
      </span>
      <p
        className={styles.message}
        role={variant === "error" ? "alert" : "status"}
        aria-atomic="true"
      >
        {message}
      </p>
      <button
        type="button"
        className={styles.close}
        onClick={() => setIsOpen(false)}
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
    </div>,
    document.body,
  );
}
