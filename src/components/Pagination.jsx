export function Pagination({ meta, onPageChange }) {
  if (!meta || meta.totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Paginação">
      <button
        type="button"
        className="btn btn-secondary btn-sm"
        disabled={!meta.hasPrevPage}
        onClick={() => onPageChange(meta.page - 1)}
      >
        Anterior
      </button>
      <span className="pagination-info">
        Página {meta.page} de {meta.totalPages}
      </span>
      <button
        type="button"
        className="btn btn-secondary btn-sm"
        disabled={!meta.hasNextPage}
        onClick={() => onPageChange(meta.page + 1)}
      >
        Próxima
      </button>
    </nav>
  );
}
