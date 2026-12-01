import { useState } from "react";
import { useDebounce } from "use-debounce";

export const useShowFilters = () => {
  const [page, setPage] = useState(0);
  const onShowMore = () => {
    setPage((value) => value + 1);
  };
  const [genre, setGenre] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 1000);
  const hasSearch = search.trim().length > 0;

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
    search,
    debouncedSearch,
    genre,
    page,
    hasSearch,
    onSearch,
    onPickGenre,
    onShowMore,
  };
};
