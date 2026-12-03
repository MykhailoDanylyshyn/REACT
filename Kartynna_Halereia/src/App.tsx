import { useState } from 'react';
import PaintingList from './components/PaintingList';
import PaintingDetails from './components/PaintingDetails';
import { paintings } from './types/Painting';
import type { Painting } from './types/Painting';

export default function App() {
    const [selectedPainting, setSelectedPainting] = useState<Painting | null>(null);
    const [searchTitle, setSearchTitle] = useState('');

    const filteredPaintings = paintings.filter((painting) =>
        `${painting.title} ${painting.artist}`
            .toLowerCase()
            .includes(searchTitle.toLowerCase())
    );

    return (
        <div className="container">
            <header className="page-header">
                <p className="eyebrow">МИСТЕЦТВО КРІЗЬ СТОЛІТТЯ</p>
                <h1>Картинна галерея</h1>
                <p className="subtitle">Відкрийте для себе шедеври відомих художників</p>
            </header>

            <div className="toolbar">
                <input
                    type="text"
                    placeholder="Пошук картини або художника..."
                    value={searchTitle}
                    onChange={(event) => setSearchTitle(event.target.value)}
                />
                <span>{filteredPaintings.length} картин</span>
            </div>

            {filteredPaintings.length > 0 ? (
                <PaintingList
                    paintings={filteredPaintings}
                    onSelect={setSelectedPainting}
                />
            ) : (
                <p className="message">Нічого не знайдено. Спробуйте інший запит.</p>
            )}

            <footer>Картинна галерея · Колекція відомих творів мистецтва</footer>

            {selectedPainting && (
                <PaintingDetails
                    painting={selectedPainting}
                    onClose={() => setSelectedPainting(null)}
                />
            )}
        </div>
    );
}
