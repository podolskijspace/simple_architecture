import { useState } from "react";
import type { Movie } from "~/types/movie";
import { optimisticUpdateShows, toggleFavorite } from "~/tasks";

export const useFavorites = (queryKey: Array<string | object>) => {
  const [loading, setLoading] = useState(false);

  const onToggleFavorite = async (movie: Movie, isChecked: boolean) => {
    setLoading(true);
    await toggleFavorite(movie, isChecked);
    await optimisticUpdateShows(queryKey, isChecked, movie.show.id);
    setLoading(false);
  };

  return { onToggleFavorite, loading };
};
