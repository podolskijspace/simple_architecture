import { useState } from "react";
import type { Movie } from "@/types/Movie";
import { useFavoriteMovies } from "./useFavoriteMovies";
import { useRemoveFavorite } from "./useRemoveFavorite";

export const usePresenter = () => {
  const [page, setPage] = useState(0);
  const { data, isLoading, isFetching, isError, refetch, queryKey } =
    useFavoriteMovies(page);
  // Сервер возвращает весь накопленный список: страницы не объединяем.
  const movies: Movie[] = (data?.data ?? []).map((show) => ({
    score: 0,
    show: { ...show, isFavorite: true },
  }));
  const { notification, onToggleFavorite, isRemoving } = useRemoveFavorite(
    movies,
    queryKey,
  );
  const hasMore = data?.hasMore ?? false;

  const onShowMore = () => {
    if (!hasMore || isFetching || isRemoving) return;
    setPage((value) => value + 1);
  };
  const onRetry = () => {
    refetch();
  };

  return {
    movies,
    hasMore,
    isPending: isLoading || isFetching,
    isError,
    onShowMore,
    onRetry,
    onToggleFavorite,
    notification,
  };
};
