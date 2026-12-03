type Params = {
  search: string;
  page: number;
  genre: string;
};
export const fetchShows = async (params: Params, signal?: AbortSignal) => {
  const { search, genre, page } = params;
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}shows?q=${search}&page=${page}&genre=${genre}`,
    {
      signal,
    },
  );
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
};
