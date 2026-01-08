import React from 'react';

// Este componente controla la navegación entre las páginas de la lista de Pokémon.
const Paginacion = ({ currentPage, onPageChange }) => {
    return (
        <div className="pagination">
            {/* Botón para regresar a la página anterior */}
            <button
                className="btn"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
            >
                Anterior
            </button>
            {/* Indicador visual de la página actual */}
            <span style={{ color: 'var(--text-main)', fontWeight: 'bold' }}>
                Página {currentPage}
            </span>
            {/* Botón para avanzar a la siguiente página */}
            <button
                className="btn"
                onClick={() => onPageChange(currentPage + 1)}
            >
                Siguiente
            </button>
        </div>
    );
};

export default Paginacion;
