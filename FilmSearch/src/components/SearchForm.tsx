import { useState } from 'react';

import type { FormEvent } from 'react';
import type { MovieType } from '../types/Movie';

interface Props {
    onSearch: (title: string, type: MovieType) => void;
}

export default function SearchForm({ onSearch }: Props) {

    // Локальний стан поля пошуку
    const [title, setTitle] = useState('');

    // Локальний стан типу фільму
    const [type, setType] = useState<MovieType>('movie');

    // Обробка натискання кнопки Search
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const searchTitle = title.trim();

        if (searchTitle === '') {
            return;
        }

        onSearch(searchTitle, type);
    };

    return (
        <form className="search-form" onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Enter movie title..."
                value={title}
                onChange={(event) => setTitle(event.target.value)}
            />

            <select
                value={type}
                onChange={(event) => setType(event.target.value as MovieType)}
            >
                <option value="movie">Movie</option>
                <option value="series">Series</option>
                <option value="episode">Episode</option>
            </select>

            <button type="submit">
                Search
            </button>

        </form>
    );
}
