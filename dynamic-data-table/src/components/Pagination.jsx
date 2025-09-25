import React from 'react';

const Pagination = ({ paginationEnabled, totalPages, currentPage, setCurrentPage }) => {
  if (!paginationEnabled || totalPages <= 1) return null;

  return (
    <div style={{ marginTop: 12, display: "flex", justifyContent: "center", alignItems: "center", gap: 12 }}>
      <button 
        onClick={() => setCurrentPage(p => Math.max(1, p - 1))} 
        disabled={currentPage === 1}
      >
        &lt; Prev
      </button>
      <span>Page {currentPage} of {totalPages}</span>
      <button 
        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} 
        disabled={currentPage === totalPages}
      >
        Next &gt;
      </button>
    </div>
  );
};

export default Pagination;