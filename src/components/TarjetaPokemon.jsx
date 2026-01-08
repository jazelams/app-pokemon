import React from 'react';

// Componente TarjetaPokemon
// Recibo los datos detallados de un Pokémon (data) y renderizo su tarjeta visual.
const TarjetaPokemon = ({ data }) => {
    return (
        <div className="pokemon-card hover-scale">
            {/* Muestro la imagen principal del Pokémon */}
            <img
                src={data.sprites.front_default}
                alt={data.name}
                className="pokemon-img"
            />
            {/* Nombre del Pokémon */}
            <h3 className="pokemon-name">{data.name}</h3>
            {/* Itero sobre los tipos para mostrar cada uno como una etiqueta */}
            <div className="pokemon-types">
                {data.types.map((t) => (
                    <span key={t.type.name} className="type-badge">
                        {t.type.name}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default TarjetaPokemon;