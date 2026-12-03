import type { Movie } from "~/types/movie";
import { useNotificationStore } from "~/stores/notificationStore";

const { addNotification } = useNotificationStore.getState();
export const toggleFavorite = async (
  movie: Movie,
  isChecked: boolean,
): Promise<void> => {
  const url = `${import.meta.env.VITE_API_URL}favorites${isChecked ? `/${movie.show.id}` : ""}`;
  const options = isChecked
    ? { method: "DELETE" }
    : {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(movie),
      };

  const response = await fetch(url, options);

  if (!response.ok) {
    addNotification({
      view: "error",
      message: "Не удалось изменить избранное. Попробуйте ещё раз.",
    });
  }
  addNotification({
    view: "success",
    message: isChecked
      ? `«${movie.show.name}» удалён из избранного.`
      : `«${movie.show.name}» добавлен в избранное.`,
  });
};
