import { Link, useParams } from 'react-router';
import PokemonDetails from '../components/PokemonDetails.jsx';

function DetailsPage({ favorites, onToggleFavorite }) {
  const { id } = useParams();

  return (
    <>
      <Link to="/" className="back-link">
        До каталогу
      </Link>
      {/* key: для іншого id React створює новий екземпляр зі станом loading */}
      <PokemonDetails
        key={id}
        id={id}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    </>
  );
}

export default DetailsPage;
