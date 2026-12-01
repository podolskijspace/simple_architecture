import { useShows } from "./useShows";
import { useFavorites } from "./useFavorites";
import { useShowFilters } from "./useShowFilters";

export const usePresenter = () => {
  const {
    search,
    debouncedSearch,
    genre,
    page,
    hasSearch,
    onSearch,
    onPickGenre,
    onShowMore,
  } = useShowFilters();
  const {
    data: { data = [], hasMore, genres = [] } = {},
    isError,
    isLoading,
    isFetching,
    refetch,
    queryKey,
  } = useShows({ search: debouncedSearch, page, genre });
  const { notification, onToggleFavorite } = useFavorites(data, queryKey);
  const handleRetry = () => {
    refetch();
  };
  const isPending =
    hasSearch && (search !== debouncedSearch || isLoading || isFetching);

  return {
    notification,
    onToggleFavorite,
    hasMore,
    hasSearch,
    search,
    onSearch,
    data,
    genre,
    onPickGenre,
    genres,
    isError,
    isPending,
    handleRetry,
    onShowMore,
  };
};
