import type { Dispatch, DispatchWithoutAction } from "react";
import classNames from "classnames";
import type { Movie } from "@/types/Movie";
import { MovieContent } from "@/components/MovieContent/MovieContent";
import styles from "./Body.module.css";

interface Props {
  onToggleFavorite: (id: Movie["show"]["id"], isChecked: boolean) => void;
  isPending: boolean;
  isError: boolean;
  movies: Movie[];
  onRetry: DispatchWithoutAction;
  genres: Movie.Genre[];
  genre: Movie.Genre;
  onPickGenre: Dispatch<Movie.Genre>;
  hasMore: boolean;
  onShowMore: DispatchWithoutAction;
}
export function Body(props: Props) {
  const {
    isPending,
    isError,
    movies,
    onRetry,
    genres,
    genre,
    onPickGenre,
    hasMore,
    onShowMore,
    onToggleFavorite,
  } = props;

  return (
    <section
      className={styles.results}
      aria-labelledby="results-title"
      aria-busy={isPending}
    >
      <div className={styles.resultsHeader}>
        <h2 id="results-title">
          {isPending ? "Finding your story…" : "Search results"}
        </h2>
        {!isPending && !isError && movies && (
          <span>
            {movies.length} {movies.length === 1 ? "result" : "results"}
          </span>
        )}
      </div>
      {genres.length > 0 && (
        <div className={styles.genres} role="group" aria-label="Genres">
          {genres.map((currGenre) => (
            <button
              key={currGenre}
              type="button"
              className={classNames(styles.genreBadge, {
                [styles.genreBadgeActive]: currGenre === genre,
              })}
              aria-pressed={currGenre === genre}
              onClick={() => onPickGenre(currGenre)}
            >
              {currGenre}
            </button>
          ))}
        </div>
      )}
      <MovieContent
        isPending={isPending}
        isError={isError}
        movies={movies}
        onToggleFavorite={onToggleFavorite}
        onRetry={onRetry}
        hasMore={hasMore}
        onShowMore={onShowMore}
      />
    </section>
  );
}
