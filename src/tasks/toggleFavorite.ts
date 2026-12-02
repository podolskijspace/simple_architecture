import type { Movie } from "~/types/Movie";

export const toggleFavorite = async (
  movie: Movie,
  isChecked: boolean,
): Promise<void> => {
  const url = `${import.meta.env.VITE_API_URL}favorites${isChecked ? `/${movie.show.id}` : ""}`;
  const options = isChecked
    ? { method: "DELETE" }
    : {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(movie),
      };

  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
};
