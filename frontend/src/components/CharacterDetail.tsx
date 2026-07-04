import type { Character } from '../types';

interface CharacterDetailProps {
  character: Character | null;
  loading: boolean;
  error: string;
  canRetry: boolean;
  onRetry: () => void;
  onBack: () => void;
}

export default function CharacterDetail({ character, loading, error, canRetry, onRetry, onBack }: CharacterDetailProps) {
  return (
    <div className="detail-view">
      <button type="button" className="back-button" onClick={onBack}>
        Volver a la lista
      </button>

      {loading ? <div className="state-message">Cargando detalle del personaje...</div> : null}
      {error ? (
        <div className="state-message state-error">
          <p>{error}</p>
          {canRetry ? (
            <button type="button" className="retry-button" onClick={onRetry}>
              Reintentar
            </button>
          ) : null}
        </div>
      ) : null}

      {character ? (
        <div className="detail-card">
          <img src={character.image} alt={character.name} />
          <div>
            <h2>{character.name}</h2>
            <dl>
              <div>
                <dt>Estado</dt>
                <dd>{character.status}</dd>
              </div>
              <div>
                <dt>Especie</dt>
                <dd>{character.species}</dd>
              </div>
              <div>
                <dt>Género</dt>
                <dd>{character.gender}</dd>
              </div>
              <div>
                <dt>Origen</dt>
                <dd>{character.origin?.name || 'Desconocido'}</dd>
              </div>
              <div>
                <dt>Ubicación</dt>
                <dd>{character.location?.name || 'Desconocido'}</dd>
              </div>
              <div>
                <dt>Episodios</dt>
                <dd>{character.episode?.length || 0}</dd>
              </div>
            </dl>
          </div>
        </div>
      ) : null}
    </div>
  );
}
