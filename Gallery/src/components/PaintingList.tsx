import PaintingCard from './PaintingCard';
import type { Painting } from '../types/Painting';

interface Props {
    paintings: Painting[];
    onSelect: (painting: Painting) => void;
}

export default function PaintingList({ paintings, onSelect }: Props) {
    return (
        <div className="painting-list">
            {paintings.map((painting) => (
                <PaintingCard
                    key={painting.id}
                    painting={painting}
                    onSelect={onSelect}
                />
            ))}
        </div>
    );
}
