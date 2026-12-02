import { useState } from "react";
import { useFavoriteMovies } from "./useFavoriteMovies";
import { useRemoveFavorite } from "./useRemoveFavorite";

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
  // Сервер возвращает весь накопленный список: страницы не объединяем.
  const { onToggleFavorite, isRemoving } = useRemoveFavorite(data, queryKey);

  const onShowMore = () => {
    if (!hasMore || isFetching || isRemoving) return;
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
