import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { obtenerPokemons, establecerPagina } from './store/pokemonSlice';
import Diseno from './components/Diseno';
import Buscador from './components/Buscador';
import TarjetaPokemon from './components/TarjetaPokemon';
import Paginacion from './components/Paginacion';

// Componente Principal de la Aplicación
// Aquí orquesto la lógica global y la estructura visual de la interfaz.

function App() {
  // Inicializo los hooks de Redux para interactuar con el estado global
  const dispatch = useDispatch();
  // Extraigo los datos necesarios del estado de 'pokemon' para usarlos en la interfaz
  const { lista, estado, error, paginaActual, terminoBusqueda } = useSelector((recurso) => recurso.pokemon);

  // Efecto para cargar los datos
  // Monitoreo la página actual y si hay una búsqueda activa. Si no la hay,
  // solicito la lista de pokémones correspondiente a la paginación.
  useEffect(() => {
    if (!terminoBusqueda) {
      const offset = (paginaActual - 1) * 6;
      dispatch(obtenerPokemons({ limite: 6, offset }));
    }
  }, [dispatch, paginaActual, terminoBusqueda]);

  // Manejador para el cambio de página
  // Despacho la acción para actualizar el número de página en el estado global
  const manejarCambioPagina = (nuevaPagina) => {
    dispatch(establecerPagina(nuevaPagina));
  };

  return (
    <Diseno>
      {/* Sección 1: Identificación Personal
          Muestro mi nombre en un panel destacado en la parte superior izquierda. */}
      <div style={{ display: 'flex' }}>
        <div className="glass-panel" style={{
          padding: '1rem 2rem',
          borderLeft: '4px solid var(--accent)',
          display: 'inline-block'
        }}>
          <h2 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 'bold' }}>
            Jazel Alejandro Marin Sanchez
          </h2>
        </div>
      </div>

      {/* Sección 2: Área de Búsqueda
          Contenedor centrado que aloja el componente Buscador para filtrar resultados. */}
      <div className="glass-panel" style={{ padding: '2rem', display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: '800px' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: 'var(--text-secondary)', textAlign: 'center' }}>Buscador</h3>
          <Buscador />
        </div>
      </div>

      {/* Sección 3: Área de Contenido Principal
          Aquí renderizo la lista de tarjetas o los estados de carga/error según corresponda. */}
      <div className="glass-panel" style={{ minHeight: '500px', padding: '2rem' }}>
        <h3 style={{ marginTop: 0, marginBottom: '2rem', color: 'var(--text-secondary)' }}>Contenido</h3>

        {estado === 'inactivo' && <div style={{ textAlign: 'center', marginTop: '20px' }}>Iniciando...</div>}

        {estado === 'cargando' && <div className="loading-spinner"></div>}

        {estado === 'fallido' && (
          <div style={{ color: '#f87171', textAlign: 'center' }}>
            Error: {typeof error === 'object' ? JSON.stringify(error) : error}
          </div>
        )}

        {estado === 'exitoso' && (
          <>
            {lista.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                No hay resultados.
              </div>
            ) : (
              <div className="grid-container">
                {lista.map((poke) => (
                  <TarjetaPokemon key={poke.id} data={poke} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Sección 4: Controles de Paginación
          Solo muestro estos controles si no se está realizando una búsqueda específica. */}
      {!terminoBusqueda && lista.length > 0 && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div className="glass-panel" style={{ padding: '0.5rem 1rem' }}>
            <Paginacion currentPage={paginaActual} onPageChange={manejarCambioPagina} />
          </div>
        </div>
      )}

    </Diseno>
  );
}

export default App;
