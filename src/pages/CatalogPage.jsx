import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import FilterForm from '../components/FilterForm.jsx';
import PokemonResults from '../components/PokemonResults.jsx';

function CatalogPage({ favorites, onToggleFavorite }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const type = searchParams.get('type') ?? '';
  const page = Math.max(1, Math.floor(Number(searchParams.get('page'))) || 1);

  useEffect(() => {
    document.title = 'Каталог покемонів';
  }, []);

  function updateUrl(filters) {
    const params = {};
    if (filters.query) params.q = filters.query;
    if (filters.type) params.type = filters.type;
    if (filters.page > 1) params.page = filters.page;
    setSearchParams(params);
  }

  function handlePageChange(nextPage) {
    updateUrl({ query, type, page: nextPage });
    window.scrollTo(0, 0);
  }

  return (
    <>
      <h1>Кого шукаємо?</h1>
      {}
      <FilterForm
        key={`${query}|${type}`}
        initialQuery={query}
        initialType={type}
        onApply={updateUrl}
      />
      {}
      <PokemonResults
        key={type}
        type={type}
        query={query}
        page={page}
        onPageChange={handlePageChange}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    </>
  );
}

export default CatalogPage;
