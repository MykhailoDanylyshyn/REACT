import { useClubs } from '../context/ClubsContext';
import { ClubItem } from './ClubItem';

export function ClubList() {
  const { state } = useClubs();

  const filteredClubs = state.clubs
    .filter(club =>
      club.city.toLowerCase().includes(state.cityFilter.toLowerCase())
    )
    .filter(club =>
      club.country.toLowerCase().includes(state.countryFilter.toLowerCase())
    )
    .filter(club =>
      !state.showFavoritesOnly || club.isFavorite
    )
    .sort((a, b) =>
      state.sortOrder === 'ASC'
        ? a.founded - b.founded
        : b.founded - a.founded
    );

  return (
    <div className="grid">
      {filteredClubs.map(c =>
        <ClubItem key={c.id} club={c} />
      )}
    </div>
  );
}
