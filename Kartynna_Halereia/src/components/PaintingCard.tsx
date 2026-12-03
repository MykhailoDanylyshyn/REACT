import type { Painting } from '../types/Painting';

interface Props {
    painting: Painting;
    onSelect: (painting: Painting) => void;
}

export default function PaintingCard({ painting, onSelect }: Props) {
    return (
        <button className="painting-card" onClick={() => onSelect(painting)}>
            <img src={painting.image} alt={painting.title} />
            <div className="painting-card-info">
                <h3>{painting.title}</h3>
                <p>{painting.artist}</p>
                <span>{painting.year}</span>
            </div>
        </button>
    );
}
