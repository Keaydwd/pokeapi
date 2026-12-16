import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import Header from './components/Header.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import DetailsPage from './pages/DetailsPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { loadFavorites, saveFavorites } from './utils/storage.js';

function App() {
  // Обране потрібне шапці й трьом сторінкам, тому стан живе тут,
  // у їхньому спільному батьківському компоненті.
  const [favorites, setFavorites] = useState(loadFavorites);
  const { pathname } = useLocation();

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  // Після переходу на іншу сторінку показуємо її від початку.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  function handleToggleFavorite(pokemon) {
    setFavorites((current) =>
      current.some((item) => item.id === pokemon.id)
        ? current.filter((item) => item.id !== pokemon.id)
        : [...current, { id: pokemon.id, name: pokemon.name }],
    );
  }

  const favoriteProps = { favorites, onToggleFavorite: handleToggleFavorite };

  return (
    <>
      <Header favoritesCount={favorites.length} />
      <main className="container">
        <Routes>
          <Route path="/" element={<CatalogPage {...favoriteProps} />} />
          <Route
            path="/pokemon/:id"
            element={<DetailsPage {...favoriteProps} />}
          />
          <Route
            path="/favorites"
            element={<FavoritesPage {...favoriteProps} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="footer container">
        Дані: <a href="https://pokeapi.co/">PokéAPI</a>. Навчальний проєкт.
      </footer>
    </>
  );
}

export default App;
