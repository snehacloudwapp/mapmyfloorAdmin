export default function Pagination({
    currentPage,
    totalPages,
    onPageChange,
    maxVisible = 4,
}) {
    if (totalPages <= 1) return null;

    const getVisiblePages = () => {
        const half = Math.floor(maxVisible / 2);

        let start = Math.max(1, currentPage - half);
        let end = Math.min(totalPages, currentPage + half);

        if (end - start + 1 < maxVisible) {
            if (start === 1) end = Math.min(totalPages, start + maxVisible - 1);
            else if (end === totalPages) start = Math.max(1, end - maxVisible + 1);
        }

        const pages = [];
        for (let i = start; i <= end; i++) pages.push(i);
        return { start, end, pages };
    };

    const { start, end, pages } = getVisiblePages();

    return (
        <div className="flex items-center justify-end gap-2 py-4 w-full">

            {/* Prev */}
            <button
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                className="px-3 py-1 border rounded-md disabled:opacity-50"
            >
                Prev
            </button>

            {/* First + dots */}
            {start > 1 && (
                <>
                    <button
                        onClick={() => onPageChange(1)}
                        className="px-3 py-1 border rounded-md"
                    >
                        1
                    </button>
                    <span className="px-2">...</span>
                </>
            )}

            {/* Visible Pages */}
            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`px-3 py-1 border rounded-md ${currentPage === page ? "bg-[#522f2f] text-white" : ""
                        }`}
                >
                    {page}
                </button>
            ))}

            {/* Last + dots */}
            {end < totalPages && (
                <>
                    <span className="px-2">...</span>
                    <button
                        onClick={() => onPageChange(totalPages)}
                        className="px-3 py-1 border rounded-md"
                    >
                        {totalPages}
                    </button>
                </>
            )}

            {/* Next */}
            <button
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className="px-3 py-1 border rounded-md disabled:opacity-50"
            >
                Next
            </button>
        </div>
    );
}



{/* 

// Usage Example:
    
<Pagination
  currentPage={currentPage}
  totalPages={Math.ceil(totalCount / limit)}
  onPageChange={(p) => setCurrentPage(p)}
/> 

*/}
