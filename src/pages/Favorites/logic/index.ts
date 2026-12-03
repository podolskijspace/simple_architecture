import { useState } from "react";
import { useFavorites } from "./useFavorites";
import { useFavoriteMovies } from "./useFavoriteMovies";

export const usePresenter = () => {
  const [page, setPage] = useState(0);
  const {
    data: { data = [], hasMore = false } = {},
    isLoading,
    isFetching,
    isError,
    refetch,
    queryKey,
  } = useFavoriteMovies(page);
  const { onToggleFavorite } = useFavorites(queryKey);

  const onShowMore = () => {
    if (!hasMore || isFetching) return;
    setPage((value) => value + 1);
  };
  const onRetry = () => {
    refetch();
  };

  return {
    movies: data,
    hasMore,
    isPending: isLoading || isFetching,
    isError,
    onShowMore,
    onRetry,
    onToggleFavorite,
  };
};
