import axios from 'axios';

import type {
    MovieDetails,
    SearchResponse
} from '../types/Movie';

// Адреса OMDb API
const API_URL = 'https://www.omdbapi.com/';

// Отримуємо API-ключ із файлу .env
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

// Створюємо функцію пошуку фільмів

export async function searchMovies(
    title: string,
    type: string,
    page: number
): Promise<SearchResponse> {

    // Для отримання 12 фільмів використовуємо два запити
    const firstPage = await axios.get<SearchResponse>(API_URL, {
        params: {
            apikey: API_KEY,
            s: title,
            type: type,
            page: (page - 1) * 2 + 1
        }
    });

    if (firstPage.data.Response === 'False') {
        throw new Error(firstPage.data.Error || 'Movie not found!');
    }

    // Другий запит отримує наступні 10 результатів
    const secondPage = await axios.get<SearchResponse>(API_URL, {
        params: {
            apikey: API_KEY,
            s: title,
            type: type,
            page: (page - 1) * 2 + 2
        }
    });

    // Об'єднуємо результати та залишаємо максимум 12
    const movies = [
        ...firstPage.data.Search,
        ...(secondPage.data.Response === 'True'
            ? secondPage.data.Search
            : [])
    ].slice(0, 12);

    return {
        ...firstPage.data,
        Search: movies
    };
}


// Отримуємо повну інформацію про фільм
export async function getMovieDetails(
    imdbID: string
): Promise<MovieDetails> {

    const response = await axios.get<MovieDetails>(API_URL, {
        params: {
            apikey: API_KEY,
            i: imdbID,
            plot: 'full'
        }
    });

    if (response.data.Response === 'False') {
        throw new Error('Movie not found!');
    }

    return response.data;
}
