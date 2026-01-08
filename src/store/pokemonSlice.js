import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Thunk para obtener la lista de pokes con paginación
export const obtenerPokemons = createAsyncThunk(
    'pokemon/obtenerPokemons',
    async (opciones = { limite: 6, offset: 0 }, { rejectWithValue }) => {
        try {
            const { limite, offset } = opciones;
            // Primero obtenemos la lista básica
            const respuesta = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${limite}&offset=${offset}`);

            // La API de lista no devuelve imágenes ni detalles completos, así que necesitamos fetchear los detalles individuales
            const promesasDetalladas = respuesta.data.results.map(async (pokemon) => {
                const respuestaDetalle = await axios.get(pokemon.url);
                return respuestaDetalle.data;
            });

            const pokemonsDetallados = await Promise.all(promesasDetalladas);
            return {
                resultados: pokemonsDetallados,
                conteo: respuesta.data.count,
            };
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Error al obtener pokémons');
        }
    }
);

// Thunk para buscar un pokemon por nombre
export const buscarPokemon = createAsyncThunk(
    'pokemon/buscarPokemon',
    async (nombre, { rejectWithValue }) => {
        try {
            const termino = nombre.toLowerCase();
            if (!termino) throw new Error('Nombre vacío');
            const respuesta = await axios.get(`https://pokeapi.co/api/v2/pokemon/${termino}`);
            return [respuesta.data];
        } catch (error) {
            return rejectWithValue('Pokémon no encontrado');
        }
    }
);

const slicePokemon = createSlice({
    name: 'pokemon',
    initialState: {
        lista: [],
        conteoTotal: 0,
        paginaActual: 1,
        itemsPorPagina: 6,
        estado: 'inactivo', // inactivo, cargando, exitoso, fallido
        error: null,
        terminoBusqueda: '',
    },
    reducers: {
        establecerPagina: (estado, accion) => {
            estado.paginaActual = accion.payload;
        },
        limpiarBusqueda: (estado) => {
            estado.terminoBusqueda = '';
            estado.estado = 'inactivo';
        }
    },
    extraReducers: (builder) => {
        builder
            // Obtener
            .addCase(obtenerPokemons.pending, (estado) => {
                estado.estado = 'cargando';
                estado.error = null;
            })
            .addCase(obtenerPokemons.fulfilled, (estado, accion) => {
                estado.estado = 'exitoso';
                estado.lista = accion.payload.resultados;
                estado.conteoTotal = accion.payload.conteo;
            })
            .addCase(obtenerPokemons.rejected, (estado, accion) => {
                estado.estado = 'fallido';
                estado.error = accion.payload || accion.error.message;
            })
            // Buscar
            .addCase(buscarPokemon.pending, (estado) => {
                estado.estado = 'cargando';
                estado.error = null;
            })
            .addCase(buscarPokemon.fulfilled, (estado, accion) => {
                estado.estado = 'exitoso';
                estado.lista = accion.payload;
                estado.conteoTotal = 1;
                estado.paginaActual = 1;
                estado.terminoBusqueda = accion.meta.arg;
            })
            .addCase(buscarPokemon.rejected, (estado, accion) => {
                estado.estado = 'fallido';
                estado.error = accion.payload;
                estado.lista = [];
            });
    },
});

export const { establecerPagina, limpiarBusqueda } = slicePokemon.actions;
export default slicePokemon.reducer;