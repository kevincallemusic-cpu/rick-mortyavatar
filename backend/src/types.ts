export interface CharacterLocation {
  name: string;
  url: string;
}

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
  origin: CharacterLocation;
  location: CharacterLocation;
  episode: string[];
}

export interface PageInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface CharactersResponse {
  info: PageInfo;
  results: Character[];
}

export interface RuntimeConfig {
  port: number;
  frontendOrigin: string;
  apiBaseUrl: string;
}
