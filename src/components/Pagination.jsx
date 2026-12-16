function Pagination({ page, pageCount, onPageChange }) {
  if (pageCount === 1) return null;

  return (
    <nav className="pagination" aria-label="Сторінки каталогу">
      <button
        type="button"
        className="button button--ghost"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        Попередня
      </button>
      <span>
        {page} з {pageCount}
      </span>
      <button
        type="button"
        className="button button--ghost"
        disabled={page === pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        Наступна
      </button>
    </nav>
  );
}

export default Pagination;
