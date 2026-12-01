interface Props {
    totalResults: number;
    currentPage: number;
    onPageChange: (page: number) => void;
}

export default function Pagination({
    totalResults,
    currentPage,
    onPageChange
}: Props) {

    // Тепер відображаємо по 12 фільмів
    const totalPages = Math.ceil(totalResults / 12);

    if (totalPages <= 1) {
        return null;
    }

    return (
        <div className="pagination">

            {Array.from(
                { length: totalPages },
                (_, index) => index + 1
            ).map((page) => (

                <button
                    key={page}
                    className={page === currentPage ? 'page-btn active' : 'page-btn'}
                    onClick={() => onPageChange(page)}
                >
                    {page}
                </button>

            ))}

        </div>
    );
}
