import type { Movie } from "~/types/movie";
import styles from "./MovieItem.module.css";

interface Props {
  onToggleFavorite: (movie: Movie, isChecked: boolean) => void;
  movie: Movie;
}
export function MovieItem({ movie, onToggleFavorite }: Props) {
  const { show } = movie;
  return (
    <article className={styles.movie} key={show.id}>
      <a
        className={styles.movieLink}
        href={show.url}
        target="_blank"
        rel="noreferrer"
      >
        <div className={styles.poster}>
          <span className={styles.noPoster}>
            Poster still behind the scenes
          </span>
          {show.image?.medium && (
            <img
              src={show.image.medium}
              alt=""
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          )}
          {show.rating?.average != null && (
            <span
              className={styles.rating}
              aria-label={`Rated ${show.rating.average} out of 10`}
            >
              ★ {show.rating.average.toFixed(1)}
            </span>
          )}
        </div>
        <div className={styles.movieBody}>
          <h3>{show.name}</h3>
          <p>
            {[show.premiered?.slice(0, 4), show.language]
              .filter(Boolean)
              .join(" · ") || "Details coming soon"}
          </p>
          <span className={styles.genres}>
            {show.genres.slice(0, 2).join(" / ") || "Genre unavailable"}
          </span>
          <span className={styles.details}>More on TVmaze ↗</span>
        </div>
      </a>
      <button
        type="button"
        className={styles.favoriteButton}
        aria-label={`Favorite: ${show.name}`}
        aria-pressed={Boolean(show.isFavorite)}
        onClick={() => onToggleFavorite(movie, Boolean(show.isFavorite))}
        title={show.isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill={show.isFavorite ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m12 3 2.78 5.63L21 9.54l-4.5 4.39 1.06 6.2L12 17.2l-5.56 2.93 1.06-6.2L3 9.54l6.22-.91L12 3Z" />
        </svg>
      </button>
    </article>
  );
}
