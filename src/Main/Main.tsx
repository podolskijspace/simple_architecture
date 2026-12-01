import styles from "./Main.module.css";
import { Header } from "./Header/Header";
import { Footer } from "./Footer/Footer";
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
    hasMore,
  } = usePresenter();

  return (
    <main className={styles.page}>
      <Header />
      <Search search={search} onSearch={onSearch} />
      {hasSearch && (
        <Body
          movies={data}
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
      <Footer />
    </main>
  );
}
