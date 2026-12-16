import { formatName } from '../utils/format.js';

function FavoriteButton({ pokemon, isFavorite, onToggle }) {
  return (
    <button
      type="button"
      className="favorite"
      aria-pressed={isFavorite}
      aria-label={`${formatName(pokemon.name)} в обраному`}
      onClick={() => onToggle(pokemon)}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M12 20.5 4.2 12.8a5 5 0 0 1 7.1-7l.7.7.7-.7a5 5 0 0 1 7.1 7Z" />
      </svg>
    </button>
  );
}

export default FavoriteButton;
