import { useState } from 'react';
import { Club } from './types';
import { useClubs } from '../context/ClubsContext';

export function ClubItem({ club }: { club: Club }) {

  const { dispatch } = useClubs();

  const [edit, setEdit] = useState(false);
  const [data, setData] = useState(club);

  return (
    <div className="card">
      {edit ? (
        <>
          <input
            value={data.name}
            onChange={e => setData({ ...data, name: e.target.value })}
          />

          <input
            value={data.city}
            onChange={e => setData({ ...data, city: e.target.value })}
          />

          <input
            value={data.country}
            onChange={e => setData({ ...data, country: e.target.value })}
          />

          <input
            type="number"
            value={data.founded}
            onChange={e => setData({ ...data, founded: +e.target.value })}
          />

          <button onClick={() => {
            dispatch({ type: 'UPDATE_CLUB', payload: data });
            setEdit(false);
          }}>
            Зберегти
          </button>
        </>
      ) : (
        <>
          <h3>{club.name}</h3>

          <p>{club.city}, {club.country}</p>
          <p>Засновано: {club.founded}</p>

          <button
            onClick={() => dispatch({
              type: 'TOGGLE_FAVORITE',
              payload: club.id
            })}
          >
            {club.isFavorite ? '⭐' : '☆'}
          </button>

          <button onClick={() => {
            setData(club);
            setEdit(true);
          }}>
            ✏️
          </button>

          <button onClick={() =>
            dispatch({ type: 'DELETE_CLUB', payload: club.id })
          }>
            🗑️
          </button>
        </>
      )}
    </div>
  );
}
