import { NotificationProvider } from "~/components/NotificationProvider/NotificationProvider";
import { Router } from "~/Router/Router";

export function App() {
  return (
    <NotificationProvider>
      <Router />
    </NotificationProvider>
  );
}
