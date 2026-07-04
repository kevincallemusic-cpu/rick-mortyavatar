import type { Character, CharactersResponse } from '../types';

const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export class ApiRequestError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${baseUrl}${path}`);
  const body = await response.text();

  const data: { error?: string } = body ? JSON.parse(body) : {};

  if (!response.ok) {
    throw new ApiRequestError(response.status, data.error || 'La solicitud falló');
  }

  return data as T;
}

export function searchCharacters({ name, page }: { name: string; page: number }): Promise<CharactersResponse> {
  const params = new URLSearchParams();

  if (name) {
    params.set('name', name);
  }

  params.set('page', String(page));

  return request(`/characters?${params.toString()}`);
}

export function getCharacterById(id: number): Promise<Character> {
  return request(`/characters/${id}`);
}
