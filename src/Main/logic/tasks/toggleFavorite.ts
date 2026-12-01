import type { Movie } from "@/types/Movie";

export const toggleFavorite = async (
  show: Movie["show"],
  isChecked: boolean,
): Promise<void> => {
  const baseUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(
    `${baseUrl}favorites${isChecked ? `/${show.id}` : ""}`,
    isChecked
      ? { method: "DELETE" }
      : {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(show),
        },
  );

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
};
