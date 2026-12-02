import { useQuery } from "@tanstack/react-query";
import type { Movie } from "~/types/Movie";
import { fetchShows } from "./tasks";

export const useShows = (rawParams: {
  search: string;
  page: number;
  genre: string;
}) => {
  const params = { ...rawParams, search: rawParams.search.trim() };
  const queryKey = ["shows", params];
  const query = useQuery<{ data: Movie[]; hasMore: boolean; genres: string[] }>(
    {
      queryFn: ({ signal }) => fetchShows(params, signal),
      queryKey,
      enabled: params.search.length > 0,
    },
  );

  return { ...query, queryKey };
};
