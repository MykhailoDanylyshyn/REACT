
import { createContext, useContext, useEffect, useReducer } from 'react';
import type { ReactNode } from 'react';

import { clubsReducer } from '../components/reducer';
import { loadClubs, saveClubs } from '../components/storage';
import type { ClubsState, Action } from '../components/types';

interface ClubsContextType {
  state: ClubsState;
  dispatch: React.Dispatch<Action>;
}

const ClubsContext = createContext<ClubsContextType | undefined>(undefined);

export function ClubsProvider({ children }: { children: ReactNode }) {

  const [state, dispatch] = useReducer(
    clubsReducer,
    null,
    () => {
      const savedSettings = localStorage.getItem('club-settings');
      const settings = savedSettings ? JSON.parse(savedSettings) : {};

      return {
        clubs: loadClubs(),
        cityFilter: settings.cityFilter ?? '',
        countryFilter: settings.countryFilter ?? '',
        sortOrder: settings.sortOrder ?? 'ASC',
        showFavoritesOnly: settings.showFavoritesOnly ?? false
      };
    }
  );

  // Збереження клубів
  useEffect(() => {
    saveClubs(state.clubs);
  }, [state.clubs]);

  // Збереження налаштувань
  useEffect(() => {
    localStorage.setItem(
      'club-settings',
      JSON.stringify({
        cityFilter: state.cityFilter,
        countryFilter: state.countryFilter,
        sortOrder: state.sortOrder,
        showFavoritesOnly: state.showFavoritesOnly
      })
    );
  }, [
    state.cityFilter,
    state.countryFilter,
    state.sortOrder,
    state.showFavoritesOnly
  ]);

  return (
    <ClubsContext.Provider value={{ state, dispatch }}>
      {children}
    </ClubsContext.Provider>
  );
}

export function useClubs() {
  const context = useContext(ClubsContext);

  if (!context) {
    throw new Error('useClubs must be used inside ClubsProvider');
  }

  return context;
}
