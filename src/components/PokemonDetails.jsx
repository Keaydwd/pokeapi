import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { getPokemon, LAST_POKEMON_ID } from '../api/pokemon.js';
import { TYPES } from '../data/labels.js';
import { formatId, formatName, getArtworkUrl } from '../utils/format.js';
import FavoriteButton from './FavoriteButton.jsx';
import StatList from './StatList.jsx';
import { EmptyMessage, ErrorMessage, Loader } from './StatusMessage.jsx';

function PokemonDetails({ id, favorites, onToggleFavorite }) {
  // loading | error | not-found | success
  const [status, setStatus] = useState('loading');
  const [pokemon, setPokemon] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const data = await getPokemon(id, controller.signal);
        setPokemon(data);
        setStatus('success');
      } catch (error) {
        if (controller.signal.aborted) return;
        setStatus(error.status === 404 ? 'not-found' : 'error');
      }
    }

    load();

    return () => controller.abort();
  }, [id, attempt]);

  useEffect(() => {
    document.title = pokemon
      ? `${formatName(pokemon.name)} — каталог покемонів`
      : 'Каталог покемонів';
  }, [pokemon]);

  function handleRetry() {
    setStatus('loading');
    setAttempt((current) => current + 1);
  }

  if (status === 'loading') return <Loader />;
  if (status === 'error') return <ErrorMessage onRetry={handleRetry} />;
  if (status === 'not-found') {
    return (
      <EmptyMessage title="Такого покемона немає">
        У каталозі номери від 1 до {LAST_POKEMON_ID}.
      </EmptyMessage>
    );
  }

  return (
    <article
      className="details"
      style={{ '--type-color': TYPES[pokemon.types[0]]?.color }}
    >
      <div className="details__hero">
        <span className="details__id">{formatId(pokemon.id)}</span>
        <img
          src={getArtworkUrl(pokemon.id)}
          alt={formatName(pokemon.name)}
          width="475"
          height="475"
        />
      </div>

      <div className="details__info">
        <div className="details__title">
          <h1>{formatName(pokemon.name)}</h1>
          <FavoriteButton
            pokemon={pokemon}
            isFavorite={favorites.some((item) => item.id === pokemon.id)}
            onToggle={onToggleFavorite}
          />
        </div>

        <ul className="types" aria-label="Типи">
          {pokemon.types.map((type) => (
            <li key={type} style={{ '--type-color': TYPES[type]?.color }}>
              <Link to={`/?type=${type}`}>{TYPES[type]?.label ?? type}</Link>
            </li>
          ))}
        </ul>

        <dl className="facts">
          <div>
            <dt>Зріст</dt>
            <dd>{pokemon.heightM.toLocaleString('uk')} м</dd>
          </div>
          <div>
            <dt>Вага</dt>
            <dd>{pokemon.weightKg.toLocaleString('uk')} кг</dd>
          </div>
          <div>
            <dt>Базовий досвід</dt>
            <dd>{pokemon.baseExperience ?? 'невідомо'}</dd>
          </div>
        </dl>

        <h2>Здібності</h2>
        <ul className="abilities">
          {pokemon.abilities.map((ability) => (
            <li key={ability.name}>
              {formatName(ability.name)}
              {ability.isHidden && ' (прихована)'}
            </li>
          ))}
        </ul>

        <h2>Характеристики</h2>
        <StatList stats={pokemon.stats} />
      </div>

      <nav className="details__nav" aria-label="Сусідні покемони">
        {pokemon.id > 1 && pokemon.id <= LAST_POKEMON_ID && (
          <Link to={`/pokemon/${pokemon.id - 1}`}>
            ← {formatId(pokemon.id - 1)}
          </Link>
        )}
        {pokemon.id < LAST_POKEMON_ID && (
          <Link to={`/pokemon/${pokemon.id + 1}`}>
            {formatId(pokemon.id + 1)} →
          </Link>
        )}
      </nav>
    </article>
  );
}

export default PokemonDetails;
