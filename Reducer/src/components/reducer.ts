import { Club, Action, ClubsState } from './types';

export function clubsReducer(state: ClubsState, action: Action): ClubsState {
  switch (action.type) {
    case 'ADD_CLUB':
      return {
        ...state,
        clubs: [...state.clubs, action.payload]
      };

    case 'UPDATE_CLUB':
      return {
        ...state,
        clubs: state.clubs.map(c =>
          c.id === action.payload.id ? action.payload : c
        )
      };

    case 'DELETE_CLUB':
      return {
        ...state,
        clubs: state.clubs.filter(c => c.id !== action.payload)
      };

    case 'LOAD_CLUBS':
      return {
        ...state,
        clubs: action.payload
      };

    case 'FILTER_CLUBS_CITY':
      return {
        ...state,
        cityFilter: action.payload
      };

    case 'FILTER_CLUBS_COUNTRY':
      return {
        ...state,
        countryFilter: action.payload
      };

    case 'SORT_CLUBS':
      return {
        ...state,
        sortOrder: action.payload
      };

    case 'TOGGLE_FAVORITE':
      return {
        ...state,
        clubs: state.clubs.map(c =>
          c.id === action.payload
            ? { ...c, isFavorite: !c.isFavorite }
            : c
        )
      };

    case 'FILTER_FAVORITES':
      return {
        ...state,
        showFavoritesOnly: action.payload
      };

    default:
      return state;
  }
}
