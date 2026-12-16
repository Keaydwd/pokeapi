import { Link, NavLink } from 'react-router';

function Header({ favoritesCount }) {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">
          Каталог покемонів
        </Link>
        <nav className="header__nav" aria-label="Головна навігація">
          <NavLink to="/" end>
            Каталог
          </NavLink>
          <NavLink to="/favorites">
            Обране <span className="header__count">{favoritesCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
