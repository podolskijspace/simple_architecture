export const fetchFavorites = async (page: number, signal: AbortSignal) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}favorites?page=${page}`,
    {
      signal,
    },
  );
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
};
