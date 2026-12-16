import { Link } from 'react-router';
import { formatId, formatName, getArtworkUrl } from '../utils/format.js';
import FavoriteButton from './FavoriteButton.jsx';

function PokemonCard({ pokemon, isFavorite, onToggleFavorite }) {
  return (
    <li className="card">
      <Link to={`/pokemon/${pokemon.id}`} className="card__link">
        <span className="card__id">{formatId(pokemon.id)}</span>
        <img
          src={getArtworkUrl(pokemon.id)}
          alt=""
          width="180"
          height="180"
          loading="lazy"
        />
        <span className="card__name">{formatName(pokemon.name)}</span>
      </Link>
      <FavoriteButton
        pokemon={pokemon}
        isFavorite={isFavorite}
        onToggle={onToggleFavorite}
      />
    </li>
  );
}

export default PokemonCard;
