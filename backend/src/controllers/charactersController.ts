import type { Express, Request, Response } from 'express';
import { apiErrors } from '../constants/api.js';
import { getCharacterById, searchCharacters } from '../services/rickAndMortyService.js';

type RequestHandler = (req: Request, res: Response) => Promise<Response | void>;

export function registerCharactersRoutes(app: Express, { apiBaseUrl }: { apiBaseUrl: string }): void {
  const handleCharacters: RequestHandler = async (req, res) => {
    const name = typeof req.query.name === 'string' ? req.query.name.trim() : '';
    const pageRaw = req.query.page;
    const page = pageRaw === undefined ? 1 : Number(pageRaw);

    if (!Number.isInteger(page) || page < 1) {
      return res.status(400).json({ error: apiErrors.invalidPage });
    }

    try {
      const data = await searchCharacters({ apiBaseUrl, name, page });
      return res.json(data);
    } catch (error) {
      if (error instanceof Error && 'status' in error && error.status === 429) {
        return res.status(429).json({ error: apiErrors.unexpectedUpstreamFailure });
      }

      if (error instanceof Error && error.message === apiErrors.unexpectedUpstreamFailure) {
        return res.status(500).json({ error: apiErrors.unexpectedUpstreamFailure });
      }

      return res.status(500).json({ error: apiErrors.unexpectedServerError });
    }
  };

  const handleCharacterDetail: RequestHandler = async (req, res) => {
    const characterId = Number(req.params.id);

    if (!Number.isInteger(characterId) || characterId < 1) {
      return res.status(404).json({ error: apiErrors.characterNotFound });
    }

    try {
      const data = await getCharacterById({ apiBaseUrl, characterId });

      if (!data) {
        return res.status(404).json({ error: apiErrors.characterNotFound });
      }

      return res.json(data);
    } catch (error) {
      if (error instanceof Error && 'status' in error && error.status === 429) {
        return res.status(429).json({ error: apiErrors.unexpectedUpstreamFailure });
      }

      if (error instanceof Error && error.message === apiErrors.unexpectedUpstreamFailure) {
        return res.status(500).json({ error: apiErrors.unexpectedUpstreamFailure });
      }

      return res.status(500).json({ error: apiErrors.unexpectedServerError });
    }
  };

  app.get('/characters', handleCharacters);
  app.get('/characters/:id', handleCharacterDetail);
}
