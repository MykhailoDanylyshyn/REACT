
import { useState } from 'react';
import { v4 as uuid } from 'uuid';
import { useClubs } from '../context/ClubsContext';

export function ClubForm() {
  const { dispatch } = useClubs();

  const [form, setForm] = useState({
    name: '',
    city: '',
    country: '',
    founded: ''
  });

  const submit = () => {
    dispatch({
      type: 'ADD_CLUB',
      payload: {
        id: uuid(),
        name: form.name,
        city: form.city,
        country: form.country,
        founded: +form.founded
      }
    });

    setForm({ name: '', city: '', country: '', founded: '' });
  };

  return (
    <div className="card">
      <input
        placeholder="Назва"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Місто"
        value={form.city}
        onChange={e => setForm({ ...form, city: e.target.value })}
      />

      <input
        placeholder="Країна"
        value={form.country}
        onChange={e => setForm({ ...form, country: e.target.value })}
      />

      <input
        type="number"
        placeholder="Рік заснування"
        value={form.founded}
        onChange={e => setForm({ ...form, founded: e.target.value })}
      />

      <button onClick={submit}>Додати</button>
    </div>
  );
}
