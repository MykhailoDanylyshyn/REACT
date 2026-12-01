// Інформація про фільм у результатах пошуку
export interface Movie {
    Title: string;
    Year: string;
    imdbID: string;
    Type: string;
    Poster: string;
}

// Повна інформація про вибраний фільм
export interface MovieDetails {
    Title: string;
    Year: string;
    Rated: string;
    Released: string;
    Runtime: string;
    Genre: string;
    Director: string;
    Writer: string;
    Actors: string;
    Plot: string;
    Language: string;
    Country: string;
    Awards: string;
    Poster: string;
    imdbRating: string;
    imdbVotes: string;
    imdbID: string;
    Type: string;
    Response: string;
}

// Відповідь API після пошуку фільмів
export interface SearchResponse {
    Search: Movie[];
    totalResults: string;
    Response: string;
    Error?: string;
}

// Типи фільмів для пошуку
export type MovieType = 'movie' | 'series' | 'episode';
