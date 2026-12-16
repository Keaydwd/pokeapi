export function Loader() {
  return (
    <div className="message" role="status">
      <span className="loader" aria-hidden="true" />
      Завантажуємо…
    </div>
  );
}

export function ErrorMessage({ onRetry }) {
  return (
    <div className="message" role="alert">
      <h2>Не вдалося завантажити дані</h2>
      <p>Перевірте з’єднання з інтернетом і спробуйте ще раз.</p>
      <button type="button" className="button" onClick={onRetry}>
        Повторити
      </button>
    </div>
  );
}

export function EmptyMessage({ title, children }) {
  return (
    <div className="message" role="status">
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}
