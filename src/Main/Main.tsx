import { Toast } from "@/components/Toast/Toast";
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
    onToggleFavorite,
    notification,
    hasMore,
  } = usePresenter();

  return (
    <main className={styles.page}>
      <Header />
      <Search search={search} onSearch={onSearch} />
      {/*  TODO: переделать, чтобы работало через ф-цию addNotification*/}
      {notification && (
        <Toast
          message={notification.message}
          variant={notification.variant}
        />
      )}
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
      <Footer />
    </main>
  );
}
