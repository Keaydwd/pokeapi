import { useEffect, useState } from 'react';
import { getPokemonList } from '../api/pokemon.js';
import PokemonList from './PokemonList.jsx';
import Pagination from './Pagination.jsx';
import { EmptyMessage, ErrorMessage, Loader } from './StatusMessage.jsx';

const PAGE_SIZE = 24;

function matches(pokemon, query) {
  const text = query.toLowerCase().replaceAll(' ', '-');
  return pokemon.name.includes(text) || String(pokemon.id) === text;
}

function PokemonResults({
  type,
  query,
  page,
  onPageChange,
  favorites,
  onToggleFavorite,
}) {
  const [status, setStatus] = useState('loading'); // loading | error | success
  const [pokemons, setPokemons] = useState([]);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const data = await getPokemonList(type, controller.signal);
        setPokemons(data);
        setStatus('success');
      } catch {
        // Запит скасували ми самі — це не помилка для користувача.
        if (controller.signal.aborted) return;
        setStatus('error');
      }
    }

    load();

    return () => controller.abort();
  }, [type, attempt]);

  function handleRetry() {
    setStatus('loading');
    setAttempt((current) => current + 1);
  }

  if (status === 'loading') return <Loader />;
  if (status === 'error') return <ErrorMessage onRetry={handleRetry} />;

  // Відфільтрований список обчислюємо під час рендеру, окремий стан не потрібен.
  const found = pokemons.filter((pokemon) => matches(pokemon, query));

  if (found.length === 0) {
    return (
      <EmptyMessage title="Нікого не знайдено">
        Перевірте ім’я (англійською) або оберіть інший тип.
      </EmptyMessage>
    );
  }

  const pageCount = Math.ceil(found.length / PAGE_SIZE);
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * PAGE_SIZE;

  return (
    <>
      <p className="results-count" role="status">
        Знайдено: {found.length}
      </p>
      <PokemonList
        pokemons={found.slice(start, start + PAGE_SIZE)}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
      <Pagination
        page={currentPage}
        pageCount={pageCount}
        onPageChange={onPageChange}
      />
    </>
  );
}

export default PokemonResults;
