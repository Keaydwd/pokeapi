const KEY = 'pokemon-favorites';

// localStorage може бути заблокований або містити пошкоджені дані.
// Застосунок має працювати й тоді, просто без збереження.
export function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function saveFavorites(favorites) {
  try {
    localStorage.setItem(KEY, JSON.stringify(favorites));
  } catch {
    // Зберегти не вдалося: обране діятиме до закриття вкладки.
  }
}
