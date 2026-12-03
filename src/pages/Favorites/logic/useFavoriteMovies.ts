import { useQuery } from "@tanstack/react-query";
import type { Movie } from "~/types/movie";
import { fetchFavorites } from "./tasks";

export interface FavoritesData {
  data: Movie[];
  hasMore: boolean;
}

export const useFavoriteMovies = (page: number) => {
  const queryKey = ["favorites", { page }];
  const query = useQuery<FavoritesData>({
    queryKey,
    queryFn: ({ signal }) => fetchFavorites(page, signal),
  });
  return { ...query, queryKey };
};
