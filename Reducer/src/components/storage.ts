
import { Club } from './types';

const KEY = 'clubs';

const initialClubs: Club[] = [
  // Україна
  { id: '1', name: 'Динамо Київ', city: 'Київ', country: 'Україна', founded: 1927 },
  { id: '2', name: 'Шахтар Донецьк', city: 'Донецьк', country: 'Україна', founded: 1936 },

  // Англія
  { id: '3', name: 'Ліверпуль', city: 'Ліверпуль', country: 'Англія', founded: 1892 },
  { id: '4', name: 'Манчестер Юнайтед', city: 'Манчестер', country: 'Англія', founded: 1878 },

  // Іспанія
  { id: '5', name: 'Реал Мадрид', city: 'Мадрид', country: 'Іспанія', founded: 1902 },
  { id: '6', name: 'Барселона', city: 'Барселона', country: 'Іспанія', founded: 1899 },

  // Німеччина
  { id: '7', name: 'Баварія', city: 'Мюнхен', country: 'Німеччина', founded: 1900 },
  { id: '8', name: 'Боруссія Дортмунд', city: 'Дортмунд', country: 'Німеччина', founded: 1909 },

  // Італія
  { id: '9', name: 'Ювентус', city: 'Турин', country: 'Італія', founded: 1897 },
  { id: '10', name: 'Мілан', city: 'Мілан', country: 'Італія', founded: 1899 }
];

export const saveClubs = (clubs: Club[]) =>
  localStorage.setItem(KEY, JSON.stringify(clubs));

export const loadClubs = (): Club[] => {
  const data = localStorage.getItem(KEY);

  if (data) {
    return JSON.parse(data);
  }

  localStorage.setItem(KEY, JSON.stringify(initialClubs));
  return initialClubs;
};
