import cors from 'cors';
import express from 'express';
import { registerCharactersRoutes } from './controllers/charactersController.js';
import { runtimeConfig } from './config/runtime.js';
import { apiErrors } from './constants/api.js';

const app = express();

app.use(
  cors({
    origin: runtimeConfig.frontendOrigin,
  })
);
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

registerCharactersRoutes(app, { apiBaseUrl: runtimeConfig.apiBaseUrl });

app.use((_req, res) => {
  res.status(404).json({ error: apiErrors.routeNotFound });
});

export default app;
