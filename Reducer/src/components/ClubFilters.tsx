import { useClubs } from '../context/ClubsContext';

export function ClubFilters() {
  const { state, dispatch } = useClubs();

  // Рахуємо кількість обраних клубів
  const favoritesCount = state.clubs.filter(club => club.isFavorite).length;

  return (
    <div className="club-filters">
      <h2>Фільтри та сортування</h2>

      <input
        type="text"
        placeholder="Фільтр за містом"
        value={state.cityFilter}
        onChange={e =>
          dispatch({ type: 'FILTER_CLUBS_CITY', payload: e.target.value })
        }
      />

      <input
        type="text"
        placeholder="Фільтр за країною"
        value={state.countryFilter}
        onChange={e =>
          dispatch({ type: 'FILTER_CLUBS_COUNTRY', payload: e.target.value })
        }
      />

      <select
        value={state.sortOrder}
        onChange={e =>
          dispatch({
            type: 'SORT_CLUBS',
            payload: e.target.value as 'ASC' | 'DESC'
          })
        }
      >
        <option value="ASC">Від старих до нових</option>
        <option value="DESC">Від нових до старих</option>
      </select>

      <div>
        <button
          onClick={() =>
            dispatch({ type: 'FILTER_FAVORITES', payload: false })
          }
        >
          Усі клуби
        </button>

        <button
          onClick={() =>
            dispatch({ type: 'FILTER_FAVORITES', payload: true })
          }
        >
          ⭐ Обрані ({favoritesCount})
        </button>
      </div>
    </div>
  );
}
