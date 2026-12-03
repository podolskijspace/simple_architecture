export interface Movie {
  score: number;
  show: Movie.Show;
}
export namespace Movie {
  export type Genre = string;
  export interface Show {
    id: number;
    isFavorite?: boolean;
    url: string;
    name: string;
    genres: Movie.Genre[];
    premiered: string | null;
    language: string | null;
    rating: { average: number | null };
    image: { medium: string; original: string } | null;
  }
}
