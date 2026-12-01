import MovieCard from './MovieCard';

import type { Movie } from '../types/Movie';

interface Props {
    movies: Movie[];
    onDetails: (imdbID: string) => void;
}

export default function MovieList({ movies, onDetails }: Props) {

    return (
        <div className="movie-list">

            {movies.map((movie) => (
                <MovieCard
                    key={movie.imdbID}
                    movie={movie}
                    onDetails={onDetails}
                />
            ))}

        </div>
    );
}
