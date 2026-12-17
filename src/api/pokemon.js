const API_URL = import.meta.env.VITE_API_URL ?? 'https://pokeapi.co/api/v2';

export const LAST_POKEMON_ID = 1025;

async function request(path, signal) {
  const response = await fetch(`${API_URL}${path}`, { signal });

  if (!response.ok) {
    const error = new Error(`Сервер відповів кодом ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

function toListItem({ name, url }) {
  return { id: Number(url.split('/').filter(Boolean).at(-1)), name };
}

export async function getPokemonList(type, signal) {
  if (type) {
    const data = await request(`/type/${encodeURIComponent(type)}`, signal);
    return data.pokemon
      .map((item) => toListItem(item.pokemon))
      .filter((pokemon) => pokemon.id <= LAST_POKEMON_ID);
  }

  const data = await request(`/pokemon?limit=${LAST_POKEMON_ID}`, signal);
  return data.results.map(toListItem);
}

export async function getPokemon(id, signal) {
  const data = await request(`/pokemon/${encodeURIComponent(id)}`, signal);

  return {
    id: data.id,
    name: data.name,
    heightM: data.height / 10,
    weightKg: data.weight / 10,
    baseExperience: data.base_experience,
    types: data.types.map((item) => item.type.name),
    abilities: data.abilities.map((item) => ({
      name: item.ability.name,
      isHidden: item.is_hidden,
    })),
    stats: data.stats.map((item) => ({
      name: item.stat.name,
      value: item.base_stat,
    })),
  };
}
