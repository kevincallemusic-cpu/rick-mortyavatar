interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled: boolean;
}

function buildVisiblePages(currentPage: number, totalPages: number): number[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, totalPages, currentPage]);

  if (currentPage > 1) {
    pages.add(currentPage - 1);
  }

  if (currentPage < totalPages) {
    pages.add(currentPage + 1);
  }

  return Array.from(pages).sort((left, right) => left - right);
}

export default function Pagination({ page, totalPages, onPageChange, disabled }: PaginationProps) {
  if (!totalPages) {
    return null;
  }

  const visiblePages = buildVisiblePages(page, totalPages);

  return (
    <div className="pagination">
      <button type="button" onClick={() => onPageChange(page - 1)} disabled={disabled || page <= 1}>
        Anterior
      </button>

      <div className="pagination-pages">
        {visiblePages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            className={pageNumber === page ? 'is-active' : ''}
            onClick={() => onPageChange(pageNumber)}
            disabled={disabled}
          >
            {pageNumber}
          </button>
        ))}
      </div>

      <button type="button" onClick={() => onPageChange(page + 1)} disabled={disabled || page >= totalPages}>
        Siguiente
      </button>
    </div>
  );
}
