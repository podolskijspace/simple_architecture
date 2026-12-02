import type { DispatchWithoutAction } from "react";
import type { Movie } from "~/types/Movie";
import { Button } from "~/ui/Button/Button";
import { MovieItem } from "./MovieItem/MovieItem";
import styles from "./Movies.module.css";

interface Props {
  onToggleFavorite: (id: Movie["show"]["id"], isChecked: boolean) => void;
  movies: Movie[];
  onShowMore: DispatchWithoutAction;
  hasMore: Boolean;
}
export function Movies({
  movies,
  onShowMore,
  hasMore,
  onToggleFavorite,
}: Props) {
  return (
    <div>
      <div className={styles.grid}>
        {movies.map(({ show }) => (
          <MovieItem
            key={show.id}
            show={show}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
      {hasMore && (
        <div className={styles.showMore}>
          <Button onClick={onShowMore}>Show more</Button>
        </div>
      )}
    </div>
  );
}
