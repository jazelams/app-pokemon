import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { buscarPokemon, limpiarBusqueda } from '../store/pokemonSlice';

// Componente Buscador
// Gestiono la entrada de texto del usuario para buscar pokémones específicos o limpiar la búsqueda.
const Buscador = () => {
    // Estado local para el valor del input y dispatch para acciones de Redux
    const [termino, setTermino] = useState('');
    const dispatch = useDispatch();

    // Manejador de envío del formulario
    // Si hay texto, busco el Pokémon; si está vacío, limpio los filtros.
    const manejarBusqueda = (e) => {
        e.preventDefault();
        if (termino.trim()) {
            dispatch(buscarPokemon(termino));
        } else {
            dispatch(limpiarBusqueda());
        }
    };

    // Manejador de cambios en el input
    // Actualizo el estado local y, si el usuario borra todo, restablezco la lista completa automáticamente.
    const manejarCambio = (e) => {
        const valor = e.target.value;
        setTermino(valor);
        if (valor === '') {
            dispatch(limpiarBusqueda());
        }
    };

    // Función para limpiar manualmente mediante el botón 'X'
    const manejarLimpieza = () => {
        setTermino('');
        dispatch(limpiarBusqueda());
    };

    return (
        <div className="search-container">
            <form onSubmit={manejarBusqueda} style={{ position: 'relative', width: '100%', maxWidth: '600px' }}>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Buscar Pokémon por nombre..."
                    value={termino}
                    onChange={manejarCambio}
                />
                {termino && (
                    <button
                        type="button"
                        onClick={manejarLimpieza}
                        style={{
                            position: 'absolute',
                            right: '15px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            color: 'var(--text-secondary)',
                            cursor: 'pointer',
                            fontSize: '1.2rem'
                        }}
                    >
                        ✕
                    </button>
                )}
            </form>
        </div>
    );
};

export default Buscador;
