const Pagination = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null; // nothing to paginate

  // Show a window of up to 5 page numbers
  const end = Math.min(totalPages, Math.max(page + 2, 5));
  const start = Math.max(1, end - 4);
  const pages = [];
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="pagination">
      <button
        className="page-btn"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
      >
        ‹ Prev
      </button>

      {pages.map((p) => (
        <button
          key={p}
          className={p === page ? "page-btn active" : "page-btn"}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}

      <button
        className="page-btn"
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
      >
        Next ›
      </button>
    </div>
  );
};

export default Pagination;