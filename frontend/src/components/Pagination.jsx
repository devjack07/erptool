import React from 'react';

const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange 
}) => {
  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Pagination Navigation">
      <button 
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="pagination-btn"
        aria-label="Go to previous page"
      >
        &lt; Previous
      </button>
      <div className="pagination-info" aria-live="polite">
        Page {currentPage} of {totalPages}
      </div>
      <button 
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="pagination-btn"
        aria-label="Go to next page"
      >
        Next &gt;
      </button>
    </nav>
  );
};

export default React.memo(Pagination);
