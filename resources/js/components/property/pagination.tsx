interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange?: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
    const getVisiblePages = (): (number | '...')[] => {
        const pages: (number | '...')[] = [];

        if (totalPages <= 5) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
            return pages;
        }

        pages.push(1);
        if (currentPage > 3) pages.push('...');

        const start = Math.max(2, currentPage - 1);
        const end = Math.min(totalPages - 1, currentPage + 1);
        for (let i = start; i <= end; i++) pages.push(i);

        if (currentPage < totalPages - 2) pages.push('...');
        pages.push(totalPages);

        return pages;
    };

    const baseBtn: React.CSSProperties = {
        width: 40,
        height: 40,
        borderRadius: 8,
        fontSize: 14,
        fontWeight: 500,
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Inter', sans-serif",
        transition: 'background-color 0.15s ease',
    };

    return (
        <div className="flex justify-center" style={{ marginTop: 48 }}>
            <nav className="flex items-center" style={{ gap: 8 }}>
                <button
                    onClick={() => onPageChange?.(currentPage - 1)}
                    disabled={currentPage === 1}
                    style={{
                        ...baseBtn,
                        background: 'none',
                        color: currentPage === 1 ? '#d1d5db' : '#9ca3af',
                        opacity: currentPage === 1 ? 0.5 : 1,
                    }}
                >
                    <span className="material-symbols-outlined">chevron_left</span>
                </button>

                {getVisiblePages().map((page, idx) =>
                    page === '...' ? (
                        <span key={`dots-${idx}`} style={{ color: '#9ca3af' }}>...</span>
                    ) : (
                        <button
                            key={page}
                            onClick={() => onPageChange?.(page)}
                            style={{
                                ...baseBtn,
                                backgroundColor: page === currentPage ? '#000' : 'transparent',
                                color: page === currentPage ? '#fff' : '#6b7280',
                            }}
                            onMouseEnter={(e) => {
                                if (page !== currentPage) e.currentTarget.style.backgroundColor = '#f3f4f6';
                            }}
                            onMouseLeave={(e) => {
                                if (page !== currentPage) e.currentTarget.style.backgroundColor = 'transparent';
                            }}
                        >
                            {page}
                        </button>
                    ),
                )}

                <button
                    onClick={() => onPageChange?.(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    style={{
                        ...baseBtn,
                        background: 'none',
                        color: '#111827',
                        opacity: currentPage === totalPages ? 0.5 : 1,
                    }}
                >
                    <span className="material-symbols-outlined">chevron_right</span>
                </button>
            </nav>
        </div>
    );
}
