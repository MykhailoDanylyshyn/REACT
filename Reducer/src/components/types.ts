export interface Club {
  id: string,
  name: string,
  city: string,
  country: string,
  founded: number,
  isFavorite?: boolean
}

export interface ClubsState {
  clubs: Club[];
  cityFilter: string;
  countryFilter: string;
  sortOrder: 'ASC' | 'DESC';
  showFavoritesOnly: boolean;
}

export type Action =
  | { type: 'ADD_CLUB'; payload: Club }
  | { type: 'UPDATE_CLUB'; payload: Club }
  | { type: 'DELETE_CLUB'; payload: string }
  | { type: 'LOAD_CLUBS'; payload: Club[] }
  | { type: 'FILTER_CLUBS_CITY'; payload: string }
  | { type: 'FILTER_CLUBS_COUNTRY'; payload: string }
  | { type: 'SORT_CLUBS'; payload: 'ASC' | 'DESC' }
  | { type: 'TOGGLE_FAVORITE'; payload: string }
  | { type: 'FILTER_FAVORITES'; payload: boolean };
