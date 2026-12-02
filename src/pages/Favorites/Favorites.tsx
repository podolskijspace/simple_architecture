import { MovieContent } from "~/components/MovieContent/MovieContent";
import { usePresenter } from "./logic";

export function Favorites() {
  const content = usePresenter();
  return <MovieContent {...content} />;
}
