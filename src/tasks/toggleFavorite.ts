import type { Movie } from "@/types/Movie.ts";

export const toggleFavorite = async (
  show: Movie["show"],
  isChecked: boolean,
): Promise<void> => {
  const url = `${import.meta.env.VITE_API_URL}favorites${isChecked ? `/${show.id}` : ""}`;
  const options = isChecked
    ? { method: "DELETE" }
    : {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(show),
      };

  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
};
