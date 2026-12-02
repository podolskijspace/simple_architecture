import { Search } from "./Search/Search";
import { Body } from "./Body/Body";
import { usePresenter } from "./logic";

export function Main() {
  const {
    search,
    onSearch,
    hasSearch,
    data,
    genre,
    onPickGenre,
    genres,
    isError,
    isPending,
    handleRetry,
    onShowMore,
    onToggleFavorite,
    hasMore,
  } = usePresenter();

  return (
    <>
      <Search search={search} onSearch={onSearch} />
      {hasSearch && (
        <Body
          movies={data}
          onToggleFavorite={onToggleFavorite}
          genre={genre}
          genres={genres}
          isError={isError}
          isPending={isPending}
          onRetry={handleRetry}
          onPickGenre={onPickGenre}
          hasMore={hasMore}
          onShowMore={onShowMore}
        />
      )}
    </>
  );
}
