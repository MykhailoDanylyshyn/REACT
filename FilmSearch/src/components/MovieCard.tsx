import type { Movie } from '../types/Movie';

interface Props {
    movie: Movie;
    onDetails: (imdbID: string) => void;
}

export default function MovieCard({ movie, onDetails }: Props) {

    return (
        <div className="movie-card">

            <img
                src={
                    movie.Poster !== 'N/A'
                        ? movie.Poster
                        : 'https://placehold.co/120x170?text=No+Poster'
                }
                alt={movie.Title}
            />

            <div className="movie-info">

                <h3>{movie.Title}</h3>

                <p>
                    <strong>Year:</strong> {movie.Year}
                </p>

                <p>
                    <strong>Type:</strong> {movie.Type}
                </p>

                <button onClick={() => onDetails(movie.imdbID)}>
                    Details
                </button>

            </div>

        </div>
    );
}
