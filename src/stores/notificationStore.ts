import { create } from "zustand";
import type { Notification } from "~/types/notification";
import type { Dispatch } from "react";

let nextId = 0;

interface NotificationStore {
  notifications: Notification[];
  addNotification: Dispatch<Omit<Notification, "id">>;
  removeNotification: Dispatch<number>;
}
export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: [],
  addNotification: (notification) => {
    if (!notification.message.trim()) return;
    const id = nextId;
    nextId += 1;
    set((state) => ({
      notifications: [...state.notifications, { ...notification, id }],
    }));
  },
  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((item) => item.id !== id),
    }));
  },
}));
