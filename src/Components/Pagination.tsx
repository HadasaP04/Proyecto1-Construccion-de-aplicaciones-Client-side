
import React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {

  // Función para generar la lista de números de página a mostrar
  const getPageNumbers = () => {
    const pageNumbers: (number | '...')[] = [];
    const maxPagesToShow = 5; // Máximo de números visibles
    
    // Si hay pocas páginas, las mostramos todas
    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
      return pageNumbers;
    }

    // Lógica para mostrar las páginas con puntos suspensivos (...)
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);

    // 1. Mostrar la página 1 si no está cerca
    if (startPage > 1) {
      pageNumbers.push(1);
      if (startPage > 2) {
        pageNumbers.push('...');
      }
    }

    // 2. Mostrar las páginas centrales
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    // 3. Mostrar la última página si no está cerca
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pageNumbers.push('...');
      }
      pageNumbers.push(totalPages);
    }

    return pageNumbers;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="pagination">
      {/* Botón ANTERIOR */}
      <button 
        disabled={currentPage === 1} 
        onClick={() => onPageChange(currentPage - 1)}
      >
        Anterior
      </button>

      {/* Números de página */}
      {pageNumbers.map((page, index) => (
        <React.Fragment key={index}>
          {page === '...' ? (
            <span className="pagination-ellipsis">...</span>
          ) : (
            <button
              className={page === currentPage ? "active" : ""}
              onClick={() => onPageChange(page as number)}
              // Deshabilitar el botón si la página es la actual (aunque ya está en el active)
              disabled={page === currentPage} 
            >
              {page}
            </button>
          )}
        </React.Fragment>
      ))}
      
      {/* Botón SIGUIENTE */}
      <button 
        disabled={currentPage === totalPages} 
        onClick={() => onPageChange(currentPage + 1)}
      >
        Siguiente
      </button>
    </div>
  );
};

export default Pagination;
