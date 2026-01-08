import React from 'react';

// Componente Diseno (Layout)
// Sirvo como contenedor principal para estructurar y centrar el contenido de la aplicación.
const Diseno = ({ children }) => {
    return (
        <div className="container animate-fade-in" style={{ maxWidth: '1400px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {children}
        </div>
    );
};

export default Diseno;
