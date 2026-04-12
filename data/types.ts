export type QuoteRating = "G" | "PG" | "PG-13" | "R";

export type Quote = {
  quote: string;
  movie: string;
  year: number;
  rating: QuoteRating;
};

export type BirthMonthRow = {
  year: number;
  month: string;
  births: number;
};

export type Birth2011Row = {
  region: string;
  births: number;
  population: number;
  area: number;
  lifeExpectancy: number;
};
