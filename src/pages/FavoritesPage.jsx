import { useEffect } from 'react';
import PokemonList from '../components/PokemonList.jsx';
import { EmptyMessage } from '../components/StatusMessage.jsx';

function FavoritesPage({ favorites, onToggleFavorite }) {
  useEffect(() => {
    document.title = 'Обране — каталог покемонів';
  }, []);

  return (
    <>
      <h1>Обране</h1>
      {favorites.length === 0 ? (
        <EmptyMessage title="Тут поки порожньо">
          Натисніть на сердечко біля покемона, щоб додати його сюди.
        </EmptyMessage>
      ) : (
        <PokemonList
          pokemons={favorites}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </>
  );
}

export default FavoritesPage;
