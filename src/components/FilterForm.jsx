import { useState } from 'react';
import { TYPES } from '../data/labels.js';

function FilterForm({ initialQuery, initialType, onApply }) {
  // Керована форма: значення полів живуть у стані, а не в DOM.
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState(initialType);

  function handleSubmit(event) {
    event.preventDefault();
    onApply({ query: query.trim(), type });
  }

  function handleReset() {
    setQuery('');
    setType('');
    onApply({ query: '', type: '' });
  }

  return (
    <form className="filter" role="search" onSubmit={handleSubmit}>
      <label className="filter__field filter__field--wide">
        Ім’я або номер
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="pikachu або 25"
          autoComplete="off"
        />
      </label>
      <label className="filter__field">
        Тип
        <select value={type} onChange={(event) => setType(event.target.value)}>
          <option value="">Усі типи</option>
          {Object.entries(TYPES).map(([name, { label }]) => (
            <option key={name} value={name}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="button">
        Знайти
      </button>
      <button
        type="button"
        className="button button--ghost"
        onClick={handleReset}
      >
        Скинути
      </button>
    </form>
  );
}

export default FilterForm;
