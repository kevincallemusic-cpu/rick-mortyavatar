import type { RuntimeConfig } from '../types.js';

export const runtimeConfig: RuntimeConfig = {
  port: Number(process.env.PORT || 3000),
  frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
  apiBaseUrl: process.env.RICK_AND_MORTY_API_BASE_URL || 'https://rickandmortyapi.com/api',
};
