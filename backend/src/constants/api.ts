import type { CharactersResponse } from '../types.js';

export const emptyCharacterPage: CharactersResponse = {
  info: { count: 0, pages: 0, next: null, prev: null },
  results: [],
};

export const apiErrors = {
  invalidPage: 'la página debe ser un entero positivo',
  characterNotFound: 'Personaje no encontrado',
  unexpectedUpstreamFailure: 'Error inesperado del servicio externo intente de nuevo más tarde',
  unexpectedServerError: 'Error inesperado del servidor',
  routeNotFound: 'Ruta no encontrada',
} as const;
