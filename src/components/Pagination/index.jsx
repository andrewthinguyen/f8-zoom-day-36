import styles from "./Pagination.module.css";

function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange = () => {},
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const isFirst = currentPage <= 1;
  const isLast = currentPage >= totalPages;

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <ul className={styles.paginationList}>
        <li className={styles.paginationItem}>
          <button
            type="button"
            className={styles.pageButton}
            onClick={() => onPageChange(1)}
            disabled={isFirst}
          >
            First
          </button>
        </li>

        <li className={styles.paginationItem}>
          <button
            type="button"
            className={styles.pageButton}
            onClick={() => onPageChange(currentPage - 1)}
            disabled={isFirst}
          >
            Previous
          </button>
        </li>

        {pages.map((p) => {
          const active = p === currentPage;
          const className = active
            ? `${styles.pageButton} ${styles.pageButtonActive}`
            : styles.pageButton;

          return (
            <li key={p} className={styles.paginationItem}>
              <button
                type="button"
                className={className}
                onClick={() => onPageChange(p)}
                disabled={active}
                aria-current={active ? "page" : undefined}
              >
                {p}
              </button>
            </li>
          );
        })}

        <li className={styles.paginationItem}>
          <button
            type="button"
            className={styles.pageButton}
            onClick={() => onPageChange(currentPage + 1)}
            disabled={isLast}
          >
            Next
          </button>
        </li>

        <li className={styles.paginationItem}>
          <button
            type="button"
            className={styles.pageButton}
            onClick={() => onPageChange(totalPages)}
            disabled={isLast}
          >
            Last
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Pagination;
