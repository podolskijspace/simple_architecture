import { useState } from "react";
import { useDebounce } from "use-debounce";
import { useShows } from "./useShows";
import { useFavorites } from "./useFavorites";

export const usePresenter = () => {
  const [page, setPage] = useState(0);
  const onShowMore = () => {
    setPage((value) => value + 1);
  };
  const [genre, setGenre] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 1000);
  const {
    data: { data = [], hasMore, genres = [] } = {},
    isError,
    isLoading,
    isFetching,
    refetch,
  } = useShows({ search: debouncedSearch, page, genre });
  const { notification, onToggleFavorite } = useFavorites(data);
  const handleRetry = () => {
    refetch();
  };
  const hasSearch = search.trim().length > 0;
  const isPending =
    hasSearch && (search !== debouncedSearch || isLoading || isFetching);

  const onPickGenre = (newGenre: string) => {
    if (genre === newGenre) setGenre("");
    else setGenre(newGenre);
    setPage(0);
  };
  const onSearch = (value: string) => {
    setSearch(value);
    setGenre("");
    setPage(0);
  };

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
