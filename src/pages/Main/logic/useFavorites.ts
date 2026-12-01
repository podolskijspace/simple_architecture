import { useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { Movie } from "@/types/Movie";
import { toggleFavorite } from "./tasks";
import type { useShows } from "./useShows";

type ShowsData = NonNullable<ReturnType<typeof useShows>["data"]>;

export const useFavorites = (
  data: Movie[],
  queryKey: ReturnType<typeof useShows>["queryKey"],
) => {
  const queryClient = useQueryClient();
  const favoriteRequestPending = useRef(false);
  const [notification, setNotification] = useState<{
    message: string;
    variant: "error" | "success";
  } | null>(null);

  const onToggleFavorite = async (
    id: Movie["show"]["id"],
    isChecked: boolean,
  ) => {
    if (favoriteRequestPending.current) return;
    const movie = data.find((item) => item.show.id === id);
    if (!movie) return;

    favoriteRequestPending.current = true;
    setNotification(null);
    const filter = { queryKey, exact: true };
    const currentQueryHash = queryClient
      .getQueryCache()
      .find(filter)?.queryHash;
    let snapshots: ReturnType<typeof queryClient.getQueriesData<ShowsData>> =
      [];

    try {
      await queryClient.cancelQueries(filter);
      snapshots = queryClient.getQueriesData<ShowsData>(filter);
      queryClient.setQueriesData<ShowsData>(filter, (previous) => {
        if (!previous) return previous;
        return {
          ...previous,
          data: previous.data.map((item) => {
            if (item.show.id !== id) return item;
            const show = { ...item.show };
            if (isChecked) delete show.isFavorite;
            else show.isFavorite = true;
            return { ...item, show };
          }),
        };
      });

      await toggleFavorite(movie.show, isChecked);
      queryClient.removeQueries({
        queryKey: ["shows"],
        predicate: (query) => query.queryHash !== currentQueryHash,
      });
      await queryClient.invalidateQueries({ queryKey: ["favorites"] });
      setNotification({
        variant: "success",
        message: isChecked
          ? `«${movie.show.name}» удалён из избранного.`
          : `«${movie.show.name}» добавлен в избранное.`,
      });
    } catch {
      snapshots.forEach(([key, previous]) => {
        if (previous) queryClient.setQueryData(key, previous);
      });
      setNotification({
        variant: "error",
        message: "Не удалось изменить избранное. Попробуйте ещё раз.",
      });
    } finally {
      favoriteRequestPending.current = false;
    }
  };

  return { notification, onToggleFavorite };
};
