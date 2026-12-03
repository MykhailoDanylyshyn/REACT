import type { Painting } from '../types/Painting';

interface Props {
    painting: Painting;
    onClose: () => void;
}

export default function PaintingDetails({ painting, onClose }: Props) {
    return (
        <div className="details-overlay" onClick={onClose}>
            <section
                className="painting-details"
                onClick={(event) => event.stopPropagation()}
            >
                <button className="close-btn" onClick={onClose} aria-label="Закрити">×</button>
                <img src={painting.image} alt={painting.title} />
                <div className="details-info">
                    <p className="eyebrow">КОЛЕКЦІЯ ВІДОМИХ ТВОРІВ</p>
                    <h2>{painting.title}</h2>
                    <p className="artist-name">{painting.artist}</p>
                    <p><strong>Рік створення:</strong> {painting.year}</p>
                    <p><strong>Розміри:</strong> {painting.size}</p>
                    <p><strong>Місцезнаходження:</strong> {painting.location}</p>
                    <p className="description">{painting.description}</p>
                </div>
            </section>
        </div>
    );
}
