import { useEffect, useState } from 'react';
import PaintingList from './components/PaintingList';
import PaintingDetails from './components/PaintingDetails';
import type { Painting } from './types/Painting';

export default function App() {
    const [paintings, setPaintings] = useState<Painting[]>([]);
    const [selectedPainting, setSelectedPainting] = useState<Painting | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('/paintings.json')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Не вдалося завантажити картини');
                }

                return response.json();
            })
            .then((data: Painting[]) => {
                setPaintings(data);
                setLoading(false);
            })
            .catch(() => {
                setError('Помилка завантаження картин.');
                setLoading(false);
            });
    }, []);

    return (
        <div className="container">
            <header className="page-header">
                <p className="eyebrow">
                    СПАДЩИНА УКРАЇНСЬКОГО МИСТЕЦТВА
                </p>

                <h1>Галерея українського живопису</h1>

                <p className="subtitle">
                    Відкрийте для себе шедеври видатних українських художників
                </p>
            </header>

            {loading ? (
                <p className="message">
                    Завантаження картин...
                </p>
            ) : error ? (
                <p className="message">
                    {error}
                </p>
            ) : (
                <PaintingList
                    paintings={paintings}
                    onSelect={setSelectedPainting}
                />
            )}

            <footer>
                Галерея українського живопису · 8 творів мистецтва
            </footer>

            {selectedPainting && (
                <PaintingDetails
                    painting={selectedPainting}
                    onClose={() => setSelectedPainting(null)}
                />
            )}
        </div>
    );
}