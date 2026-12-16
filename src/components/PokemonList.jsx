import PokemonCard from './PokemonCard.jsx';

function PokemonList({ pokemons, favorites, onToggleFavorite }) {
  return (
    <ul className="grid">
      {pokemons.map((pokemon) => (
        <PokemonCard
          key={pokemon.id}
          pokemon={pokemon}
          isFavorite={favorites.some((item) => item.id === pokemon.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </ul>
  );
}

export default PokemonList;
