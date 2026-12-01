import type { DispatchWithoutAction } from "react";
import type { Movie } from "@/types/Movie.ts";
import { Loading } from "./Loading/Loading.tsx";
import { Error } from "./Error/Error.tsx";
import { Empty } from "./Empty/Empty.tsx";
import { Movies } from "./Movies/Movies.tsx";

interface Props {
  onToggleFavorite: (id: Movie["show"]["id"], isChecked: boolean) => void;
  isPending: boolean;
  isError: boolean;
  movies: Movie[];
  onRetry: DispatchWithoutAction;
  hasMore: boolean;
  onShowMore: DispatchWithoutAction;
}

export function MovieContent({
  isPending,
  isError,
  movies,
  onRetry,
  hasMore,
  onShowMore,
  onToggleFavorite,
}: Props) {
  if (isPending) return <Loading />;
  if (isError) return <Error onRetry={onRetry} />;
  if (!movies?.length) return <Empty />;

  return (
    <Movies
      movies={movies}
      onShowMore={onShowMore}
      hasMore={hasMore}
      onToggleFavorite={onToggleFavorite}
    />
  );
}
