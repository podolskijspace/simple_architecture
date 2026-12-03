import { queryClient } from "~/stores/queryStore";
import type { Movie } from "~/types/movie";

const LIST_KEYS = ["shows", "favorites"];
// Выглядит странно, что мне нужно здесь повторно типизировать
interface ReturnData extends Object {
  data: Movie[];
}
export const optimisticUpdateShows = async (
  queryKey: Array<string | object>,
  isChecked: boolean,
  id: number,
) => {
  const filter = { queryKey, exact: true };
  const currentQueryHash = queryClient.getQueryCache().find(filter)?.queryHash;
  if (typeof queryKey[0] !== "string" || !LIST_KEYS.includes(queryKey[0]))
    throw new Error("Неверный ключ в queryKey");

  try {
    // Мы ведь запросы не отправляли, нужно ли??
    await queryClient.cancelQueries(filter);
    queryClient.setQueriesData<ReturnData>(filter, (previous) => {
      if (!previous) return previous;
      return {
        ...previous,
        data: previous.data.map((item) => {
          if (item.show.id !== id) return item;
          const show = { ...item.show };
          if (isChecked) delete show.isFavorite;
          else show.isFavorite = true;
          return { ...item, show };
        }),
      };
    });
    queryClient.removeQueries({
      queryKey: [queryKey[0]],
      predicate: (query) => query.queryHash !== currentQueryHash,
    });
    const fetches = [];
    LIST_KEYS.filter((key) => key !== queryKey[0]).forEach((key) => {
      fetches.push(() => queryClient.invalidateQueries({ queryKey: [key] }));
    });
    await Promise.all(fetches);
  } catch (e) {
    // По идее, здесь бы сбрасывать кэш или что-то вроде того
    console.error(e);
  }
};
