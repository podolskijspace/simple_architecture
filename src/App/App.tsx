import { Router } from "~/Router/Router";
import { Providers } from "./Providers/Providers";

export function App() {
  return (
    <Providers>
      <Router />
    </Providers>
  );
}
