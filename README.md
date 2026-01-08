# Examen Técnico Junior Frontend - PokéDex Pro

Esta aplicación fue construida como parte de una prueba técnica para demostrar habilidades en React, Redux Toolkit, Consumo de APIs y Diseño UI/UX Responsive.

## Características

- **Stack Tecnológico**: React 18, Vite, Redux Toolkit, Axios.
- **Diseño**: Interfaz moderna con fondo de efecto desvanecido de dos colores que congenian con el tema.
- **API**: Integración con PokéAPI para obtener datos en tiempo real como nombres,tipo del pokemon y al igual que su imagen.
- **Funcionalidades**:
  - Listado de Pokémon (6 por página).
  - Paginación.
  - Buscador por nombre exacto.
  - Visualización de tipo de pokemon con su respectiva imagen.

## Estructura del Proyecto

- `/src/store`: Contiene la configuración de Redux (`store.js`) y el slice de Pokémon (`pokemonSlice.js`) donde se maneja el estado y se maneja toda la información de los pokemones con el uso de la API de PokéAPI y Redux Toolkit.
- `/src/components`: Componentes reutilizables (`PokemonCard`, `SearchBar`, etc.).
- `/src/index.css`: Hoja de estilos global con variables CSS y clases de utilidad para el diseño.

## Cómo ejecutar

1. Clona este repositorio (si aplica).
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Corre el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abre tu navegador en la URL indicada  que proporciona la terminal( `http://localhost:5173` en mi caso).
