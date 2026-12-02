import { MovieContent } from "~/components/MovieContent/MovieContent";
import { Toast } from "~/ui/Toast/Toast";
import { usePresenter } from "./logic";

export function Favorites() {
  const { notification, ...content } = usePresenter();

  return (
    <>
      {notification && (
        <Toast message={notification.message} variant={notification.variant} />
      )}
      <MovieContent {...content} />
    </>
  );
}
