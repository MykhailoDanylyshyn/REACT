import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import SearchForm from './components/SearchForm';
import MovieList from './components/MovieList';
import MovieDetails from './components/MovieDetails';
import Pagination from './components/Pagination';

import { searchMovies } from './api/movieService';

import type { MovieType } from './types/Movie';

export default function App() {

    // Назва фільму, за якою виконується пошук
    const [searchTitle, setSearchTitle] = useState('');

    // Тип пошуку: movie, series або episode
    const [movieType, setMovieType] = useState<MovieType>('movie');

    // Поточна сторінка результатів
    const [currentPage, setCurrentPage] = useState(1);

    // ID фільму, детальну інформацію якого відкриваємо
    const [selectedMovie, setSelectedMovie] = useState('');

    // Пошук фільмів через TanStack Query
    const {
        data,
        isLoading,
        isError,
        error
    } = useQuery({
        queryKey: ['movies', searchTitle, movieType, currentPage],

        queryFn: () => searchMovies(
            searchTitle,
            movieType,
            currentPage
        ),

        enabled: searchTitle !== ''
    });

    // Обробка нового пошуку
    const handleSearch = (title: string, type: MovieType) => {
        setSearchTitle(title);
        setMovieType(type);
        setCurrentPage(1);
        setSelectedMovie('');
    };

    // Перехід на іншу сторінку
    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        setSelectedMovie('');
    };

    // Відкриття деталей фільму
    const handleDetails = (imdbID: string) => {
        setSelectedMovie(imdbID);
    };

    return (
        <div className="container">

            <header>
                <h1>Film Search</h1>
                <p>Find information about your favourite movies</p>
            </header>

            <SearchForm onSearch={handleSearch} />

            {/* Повідомлення про завантаження */}
            {isLoading && (
                <p className="message">Loading movies...</p>
            )}

            {/* Повідомлення про помилку */}
            {isError && (
                <p className="message error">
                    {error.message.includes('Too many results')
                    ? 'Занадто багато результатів. Уточніть назву фільму.'
                    : error.message}
                </p>
            )}

            {/* Список знайдених фільмів */}
            {data && (
                <>
                    <MovieList
                        movies={data.Search}
                        onDetails={handleDetails}
                    />

                    <Pagination
                        totalResults={Number(data.totalResults)}
                        currentPage={currentPage}
                        onPageChange={handlePageChange}
                    />
                </>
            )}

            {/* Детальна інформація про вибраний фільм */}
            {selectedMovie && (
                <MovieDetails
                    imdbID={selectedMovie}
                    onClose={() => setSelectedMovie('')}
                />
            )}

        </div>
    );
}
