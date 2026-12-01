import type { DispatchWithoutAction } from "react";
import type { Movie } from "@/types/Movie";
import { Loading } from "./Loading/Loading";
import { Error } from "./Error/Error";
import { Empty } from "./Empty/Empty";
import { Movies } from "./Movies/Movies";

interface Props {
  isPending: boolean;
  isError: boolean;
  movies: Movie[];
  onRetry: DispatchWithoutAction;
  hasMore: boolean;
  onShowMore: DispatchWithoutAction;
}

export function Content({
  isPending,
  isError,
  movies,
  onRetry,
  hasMore,
  onShowMore,
}: Props) {
  if (isPending) return <Loading />;
  if (isError) return <Error onRetry={onRetry} />;
  if (!movies?.length) return <Empty />;

  return <Movies movies={movies} onShowMore={onShowMore} hasMore={hasMore} />;
}
