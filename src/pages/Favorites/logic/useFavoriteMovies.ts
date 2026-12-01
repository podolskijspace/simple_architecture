import { useQuery } from "@tanstack/react-query";
import type { Movie } from "@/types/Movie";

export interface FavoritesData {
  data: Movie["show"][];
  hasMore: boolean;
  page: string;
}

export const useFavoriteMovies = (page: number) => {
  const queryKey = ["favorites", { page }];
  const query = useQuery<FavoritesData>({
    queryKey,
    queryFn: async ({ signal }) => {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}favorites?page=${page}`,
        { signal },
      );
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      return response.json();
    },
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: 600_000,
  });
  return { ...query, queryKey };
};
