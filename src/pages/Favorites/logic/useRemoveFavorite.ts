import { useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { Movie } from "@/types/Movie";
import { toggleFavorite } from "@/tasks";
import type { FavoritesData, useFavoriteMovies } from "./useFavoriteMovies";

export const useRemoveFavorite = (
  movies: Movie[],
  queryKey: ReturnType<typeof useFavoriteMovies>["queryKey"],
) => {
  const queryClient = useQueryClient();
  const pending = useRef(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [notification, setNotification] = useState<{
    message: string;
    variant: "error" | "success";
  } | null>(null);

  const onToggleFavorite = async (id: number) => {
    if (pending.current) return;
    const movie = movies.find((item) => item.show.id === id);
    if (!movie) return;

    pending.current = true;
    setIsRemoving(true);
    setNotification(null);
    const filter = { queryKey, exact: true };
    const currentQueryHash = queryClient
      .getQueryCache()
      .find(filter)?.queryHash;
    let snapshots: ReturnType<
      typeof queryClient.getQueriesData<FavoritesData>
    > = [];

    try {
      try {
        await queryClient.cancelQueries(filter);
        snapshots = queryClient.getQueriesData<FavoritesData>(filter);
        queryClient.setQueriesData<FavoritesData>(
          filter,
          (previous) =>
            previous && {
              ...previous,
              data: previous.data.filter((show) => show.id !== id),
            },
        );
        await toggleFavorite(movie.show, true);
      } catch {
        snapshots.forEach(([key, previous]) => {
          if (previous) queryClient.setQueryData(key, previous);
        });
        setNotification({
          variant: "error",
          message:
            "Не удалось удалить фильм из избранного. Попробуйте ещё раз.",
        });
        return;
      }

      queryClient.removeQueries({
        queryKey: ["favorites"],
        predicate: (query) => query.queryHash !== currentQueryHash,
      });
      queryClient.removeQueries({ queryKey: ["shows"] });
      setNotification({
        variant: "success",
        message: `«${movie.show.name}» удалён из избранного.`,
      });

      const current = queryClient.getQueryData<FavoritesData>(queryKey);
      if (current?.data.length === 0 && current.hasMore) {
        // DELETE уже выполнен: ошибка загрузки не должна откатывать удаление.
        await queryClient.invalidateQueries(filter);
      }
    } finally {
      pending.current = false;
      setIsRemoving(false);
    }
  };

  return { notification, onToggleFavorite, isRemoving };
};
