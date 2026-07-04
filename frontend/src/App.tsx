import { useEffect, useState } from 'react';
import { ApiRequestError, getCharacterById, searchCharacters } from './services/api';
import useDebounce from './hooks/useDebounce';
import SearchBar from './components/SearchBar';
import CharacterList from './components/CharacterList';
import Pagination from './components/Pagination';
import CharacterDetail from './components/CharacterDetail';
import type { Character, PageInfo } from './types';

const INITIAL_PAGE = 1;

export default function App() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(INITIAL_PAGE);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [pageInfo, setPageInfo] = useState<PageInfo>({ count: 0, pages: 0, next: null, prev: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [errorStatus, setErrorStatus] = useState<number | null>(null);
  const [selectedCharacterId, setSelectedCharacterId] = useState<number | null>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');
  const [detailErrorStatus, setDetailErrorStatus] = useState<number | null>(null);
  const [charactersRetryToken, setCharactersRetryToken] = useState(0);
  const [detailRetryToken, setDetailRetryToken] = useState(0);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    let ignore = false;

    async function loadCharacters() {
      setLoading(true);
      setError('');
      setErrorStatus(null);

      try {
        const data = await searchCharacters({ name: debouncedQuery, page });

        if (ignore) {
          return;
        }

        setCharacters(data.results || []);
        setPageInfo(data.info || { count: 0, pages: 0, next: null, prev: null });
      } catch (requestError) {
        if (ignore) {
          return;
        }

        setCharacters([]);
        setPageInfo({ count: 0, pages: 0, next: null, prev: null });
        setError(requestError instanceof Error ? requestError.message : 'No se pudieron cargar los personajes');
        setErrorStatus(requestError instanceof ApiRequestError ? requestError.status : null);
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadCharacters();

    return () => {
      ignore = true;
    };
  }, [debouncedQuery, page, charactersRetryToken]);

  useEffect(() => {
    const characterId = selectedCharacterId;

    if (characterId === null) {
      return;
    }

    let ignore = false;

    async function loadCharacterDetail(id: number) {
      setDetailLoading(true);
      setDetailError('');
      setDetailErrorStatus(null);

      try {
        const data = await getCharacterById(id);

        if (!ignore) {
          setSelectedCharacter(data);
        }
      } catch (requestError) {
        if (!ignore) {
          setDetailError(requestError instanceof Error ? requestError.message : 'No se pudo cargar el detalle del personaje');
          setDetailErrorStatus(requestError instanceof ApiRequestError ? requestError.status : null);
          setSelectedCharacter(null);
        }
      } finally {
        if (!ignore) {
          setDetailLoading(false);
        }
      }
    }

    loadCharacterDetail(characterId);

    return () => {
      ignore = true;
    };
  }, [selectedCharacterId, detailRetryToken]);

  const handleSearchChange = (nextQuery: string) => {
    setQuery(nextQuery);
    setPage(INITIAL_PAGE);
  };

  const handleSelectCharacter = (id: number) => {
    setSelectedCharacterId(id);
    setSelectedCharacter(null);
  };

  const handleBack = () => {
    setSelectedCharacterId(null);
    setSelectedCharacter(null);
    setDetailError('');
    setDetailErrorStatus(null);
  };

  const handleRetryCharacters = () => {
    setCharactersRetryToken((current) => current + 1);
  };

  const handleRetryCharacterDetail = () => {
    setDetailRetryToken((current) => current + 1);
  };

  const isRateLimited = errorStatus === 429;
  const isDetailRateLimited = detailErrorStatus === 429;

  const isDetailOpen = selectedCharacterId !== null;

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Explorador de Rick y Morty</p>
          <h1>Busca personajes de Rick and Morty</h1>
        </div>
      </section>

      <section className="panel">
        <SearchBar value={query} onChange={handleSearchChange} />

        {isDetailOpen ? (
          <CharacterDetail
            character={selectedCharacter}
            loading={detailLoading}
            error={detailError}
            canRetry={isDetailRateLimited}
            onRetry={handleRetryCharacterDetail}
            onBack={handleBack}
          />
        ) : (
          <>
            <CharacterList
              characters={characters}
              loading={loading}
              error={error}
              canRetry={isRateLimited}
              onRetry={handleRetryCharacters}
              onSelectCharacter={handleSelectCharacter}
            />
            <Pagination page={page} totalPages={pageInfo.pages || 0} onPageChange={setPage} disabled={loading} />
          </>
        )}
      </section>
    </main>
  );
}
