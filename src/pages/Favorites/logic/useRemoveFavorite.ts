import { useNotifications } from "~/components/NotificationProvider/NotificationProvider";
import { useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { Movie } from "~/types/Movie";
import { toggleFavorite } from "~/tasks";
import type { FavoritesData, useFavoriteMovies } from "./useFavoriteMovies";

export const useRemoveFavorite = (
  movies: Movie[],
  queryKey: ReturnType<typeof useFavoriteMovies>["queryKey"],
) => {
  const queryClient = useQueryClient();
  const pending = useRef(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const { addNotification } = useNotifications();

  const onToggleFavorite = async (id: number) => {
    if (pending.current) return;
    const movie = movies.find((item) => item.show.id === id);
    if (!movie) return;

    pending.current = true;
    setIsRemoving(true);
    let previous: FavoritesData | undefined;

    try {
      await queryClient.cancelQueries({ queryKey, exact: true });
      previous = queryClient.getQueryData<FavoritesData>(queryKey);
      queryClient.setQueryData<FavoritesData>(
        queryKey,
        (current) =>
          current && {
            ...current,
            data: current.data.map((item) =>
              item.show.id === id
                ? { ...item, show: { ...item.show, isFavorite: false } }
                : item,
            ),
          },
      );
      await toggleFavorite(movie, true);
      addNotification({
        view: "success",
        message: `«${movie.show.name}» удалён из избранного.`,
      });
    } catch {
      if (previous) queryClient.setQueryData(queryKey, previous);
      addNotification({
        view: "error",
        message: "Не удалось удалить фильм из избранного. Попробуйте ещё раз.",
      });
    } finally {
      pending.current = false;
      setIsRemoving(false);
    }
  };

  return {
    onToggleFavorite,
    isRemoving,
  };
};
