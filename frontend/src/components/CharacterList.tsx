import type { Character } from '../types';

interface CharacterListProps {
  characters: Character[];
  loading: boolean;
  error: string;
  canRetry: boolean;
  onRetry: () => void;
  onSelectCharacter: (id: number) => void;
}

export default function CharacterList({ characters, loading, error, canRetry, onRetry, onSelectCharacter }: CharacterListProps) {
  if (loading) {
    return <div className="state-message">Cargando personajes...</div>;
  }

  if (error) {
    return (
      <div className="state-message state-error">
        <p>{error}</p>
        {canRetry ? (
          <button type="button" className="retry-button" onClick={onRetry}>
            Reintentar
          </button>
        ) : null}
      </div>
    );
  }

  if (!characters.length) {
    return <div className="state-message">No se encontraron resultados.</div>;
  }

  return (
    <div className="character-grid">
      {characters.map((character) => (
        <button
          type="button"
          key={character.id}
          className="character-card"
          onClick={() => onSelectCharacter(character.id)}
        >
          <img src={character.image} alt={character.name} />
          <div className="character-card-body">
            <h2>{character.name}</h2>
            <p>{character.status}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
