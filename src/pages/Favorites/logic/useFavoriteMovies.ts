import { useQuery } from "@tanstack/react-query";
import type { Movie } from "~/types/Movie";
import { fetchFavorites } from "./tasks";

export interface FavoritesData {
  data: Movie["show"][];
  hasMore: boolean;
  page: string;
}

export const useFavoriteMovies = (page: number) => {
  const queryKey = ["favorites", { page }];
  const query = useQuery({
    queryKey,
    queryFn: ({ signal }) => fetchFavorites(page, signal),
  });
  return { ...query, queryKey };
};
