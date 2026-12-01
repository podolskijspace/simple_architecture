import type { DispatchWithoutAction } from "react";
import type { Movie } from "@/types/Movie";
import { Button } from "@/components/Button/Button";
import { MovieItem } from "./MovieItem/MovieItem";
import styles from "./Movies.module.css";

interface Props {
  movies: Movie[];
  onShowMore: DispatchWithoutAction;
  hasMore: Boolean;
}
export function Movies({ movies, onShowMore, hasMore }: Props) {
  return (
    <div>
      <div className={styles.grid}>
        {movies.map(({ show }) => (
          <MovieItem show={show} />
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
