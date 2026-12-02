import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { Toast } from "./Toast/Toast";
import type { NotificationOptions } from "./Toast/Toast";
import styles from "./NotificationProvider.module.css";

interface Notification extends NotificationOptions {
  id: number;
}

const NotificationContext = createContext<{
  addNotification: (notification: NotificationOptions) => void;
} | null>(null);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const nextId = useRef(0);
  const addNotification = useCallback((notification: NotificationOptions) => {
    if (!notification.message.trim()) return;
    const id = nextId.current;
    nextId.current += 1;
    setNotifications((previous) => [...previous, { ...notification, id }]);
  }, []);
  const removeNotification = useCallback((id: number) => {
    setNotifications((previous) => previous.filter((item) => item.id !== id));
  }, []);
  const value = useMemo(() => ({ addNotification }), [addNotification]);

  return (
    <NotificationContext.Provider value={value}>
      {children}
      {notifications.length > 0 &&
        createPortal(
          <div className={styles.container}>
            {notifications.map(({ id, ...notification }) => (
              <Toast
                key={id}
                {...notification}
                id={id}
                onClose={removeNotification}
              />
            ))}
          </div>,
          document.body,
        )}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotifications must be used within NotificationProvider",
    );
  }
  return context;
}
