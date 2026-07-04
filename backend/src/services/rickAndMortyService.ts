import { apiErrors, emptyCharacterPage } from '../constants/api.js';
import type { Character, CharactersResponse } from '../types.js';

function buildCharacterUrl(apiBaseUrl: string, path = ''): string {
  return `${apiBaseUrl}/character${path}`;
}

class UpstreamResponseError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function searchCharacters({
  apiBaseUrl,
  name,
  page,
}: {
  apiBaseUrl: string;
  name: string;
  page: number;
}): Promise<CharactersResponse> {
  const upstreamUrl = new URL(buildCharacterUrl(apiBaseUrl));
  upstreamUrl.searchParams.set('page', String(page));

  if (name) {
    upstreamUrl.searchParams.set('name', name);
  }

  try {
    const response = await fetch(upstreamUrl);

    if (response.status === 404) {
      return emptyCharacterPage;
    }

    if (response.status === 429) {
      console.error('Rick and Morty upstream rate limit:', response.status, await response.text());
      throw new UpstreamResponseError(response.status, apiErrors.unexpectedUpstreamFailure);
    }

    if (!response.ok) {
      console.error('Rick and Morty upstream error:', response.status, await response.text());
      throw new UpstreamResponseError(response.status, apiErrors.unexpectedUpstreamFailure);
    }

    const data = (await response.json()) as CharactersResponse;
    return { info: data.info, results: data.results };
  } catch (error) {
    if (error instanceof UpstreamResponseError) {
      throw error;
    }

    console.error('Characters service failed:', error);
    throw new Error(apiErrors.unexpectedServerError);
  }
}

export async function getCharacterById({
  apiBaseUrl,
  characterId,
}: {
  apiBaseUrl: string;
  characterId: number;
}): Promise<Character | null> {
  try {
    const response = await fetch(buildCharacterUrl(apiBaseUrl, `/${characterId}`));

    if (response.status === 404) {
      return null;
    }

    if (response.status === 429) {
      console.error('Rick and Morty detail rate limit:', response.status, await response.text());
      throw new UpstreamResponseError(response.status, apiErrors.unexpectedUpstreamFailure);
    }

    if (!response.ok) {
      console.error('Rick and Morty detail upstream error:', response.status, await response.text());
      throw new UpstreamResponseError(response.status, apiErrors.unexpectedUpstreamFailure);
    }

    return (await response.json()) as Character;
  } catch (error) {
    if (error instanceof UpstreamResponseError) {
      throw error;
    }

    console.error('Character detail service failed:', error);
    throw new Error(apiErrors.unexpectedServerError);
  }
}
