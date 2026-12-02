import { useQuery } from "@tanstack/react-query";
import type { Movie } from "~/types/Movie";

export const useShows = (rawParams: {
  search: string;
  page: number;
  genre: string;
}) => {
  const params = { ...rawParams, search: rawParams.search.trim() };
  const queryKey = ["shows", params];
  const queryFn = async ({ signal }) => {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}shows?q=${encodeURIComponent(params.search)}&page=${encodeURIComponent(params.page)}&genre=${encodeURIComponent(params.genre)}`,
      { signal },
    );
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    return response.json();
  };
  const query = useQuery<{ data: Movie[]; hasMore: boolean; genres: string[] }>(
    {
      queryFn,
      queryKey,
      enabled: params.search.length > 0,
      retry: false,
      refetchOnWindowFocus: false,
      staleTime: 600_000,
    },
  );

  return { ...query, queryKey };
};
