import { useEffect } from 'react';
import { Link } from 'react-router';

function NotFoundPage() {
  useEffect(() => {
    document.title = 'Сторінку не знайдено — каталог покемонів';
  }, []);

  return (
    <div className="message">
      <h1>404: такої сторінки немає</h1>
      <p>Можливо, в адресі помилка.</p>
      <Link to="/" className="button">
        До каталогу
      </Link>
    </div>
  );
}

export default NotFoundPage;
