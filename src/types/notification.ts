export interface Notification {
  id: number;
  message: string;
  duration?: number;
  view?: "error" | "success" | "info";
}
