import type { ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { NotificationProvider } from "~/App/Providers/NotificationProvider/NotificationProvider";
import { queryClient } from "~/stores/queryStore";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <NotificationProvider>{children}</NotificationProvider>
    </QueryClientProvider>
  );
}
