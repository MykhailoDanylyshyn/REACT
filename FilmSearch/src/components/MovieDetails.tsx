import { useQuery } from '@tanstack/react-query';

import { getMovieDetails } from '../api/movieService';

interface Props {
    imdbID: string;
    onClose: () => void;
}

export default function MovieDetails({ imdbID, onClose }: Props) {

    // Завантажуємо повну інформацію про фільм
    const {
        data: movie,
        isLoading,
        isError,
        error
    } = useQuery({
        queryKey: ['movieDetails', imdbID],
        queryFn: () => getMovieDetails(imdbID)
    });

    // Стан завантаження
    if (isLoading) {
        return <p className="message">Loading details...</p>;
    }

    // Обробка помилки
    if (isError) {
        return (
            <div className="message error">
                {error.message}
            </div>
        );
    }

    // Якщо дані ще відсутні
    if (!movie) {
        return null;
    }

    return (
        <div className="details">

            <div className="details-header">
                <h2>{movie.Title}</h2>

                <button className="close-btn" onClick={onClose}>
                    Close
                </button>
            </div>

            <div className="details-content">

                <img
                    src={
                        movie.Poster !== 'N/A'
                            ? movie.Poster
                            : 'https://placehold.co/200x300?text=No+Poster'
                    }
                    alt={movie.Title}
                />

                <div className="details-info">

                    <p><strong>Year:</strong> {movie.Year}</p>
                    <p><strong>Rated:</strong> {movie.Rated}</p>
                    <p><strong>Genre:</strong> {movie.Genre}</p>
                    <p><strong>Director:</strong> {movie.Director}</p>
                    <p><strong>Actors:</strong> {movie.Actors}</p>
                    <p><strong>Country:</strong> {movie.Country}</p>
                    <p><strong>Runtime:</strong> {movie.Runtime}</p>
                    <p><strong>IMDb rating:</strong> {movie.imdbRating}</p>
                    <p><strong>Plot:</strong> {movie.Plot}</p>

                </div>

            </div>

        </div>
    );
}
