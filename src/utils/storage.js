const KEY = 'pokemon-favorites';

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
      // localStorage недоступний: обране просто не збережетьсяй
  }
}
