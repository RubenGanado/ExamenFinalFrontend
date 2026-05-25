"use client";

import "./styles.css";

const Paginador = ({ next, prev, page, totalPages, setPage }: any) => {
  const firstPages = [1, 2, 3].filter((num) => num <= totalPages);
  const lastPages = [totalPages - 2, totalPages - 1, totalPages].filter((num) => num > 3);
  const allPages = [...new Set([...firstPages, page, ...lastPages])].sort((a, b) => a - b);

  return (
    <div className="PaginadorContainer">
      {prev && (
        <button className="arrowContainer" onClick={() => setPage(page - 1)}>
          {"<"}
        </button>
      )}
      
      {allPages.map((num) => (
        <button
          key={num}
          className={`pageButton ${num === page ? "active" : ""}`}
          onClick={() => setPage(num)}
        >
          {num}
        </button>
      ))}
      
      {next && (
        <button className="arrowContainer" onClick={() => setPage(page + 1)}>
          {">"}
        </button>
      )}
    </div>
  );
};

export default Paginador;
