# Каталог покемонів

Індивідуальне завдання з дисципліни «Розробка вебзастосунків на React».
**Заявлений рівень: D.**

Застосунок показує каталог із 1025 покемонів. Їх можна шукати за ім'ям або номером,
фільтрувати за типом, відкривати сторінку з детальною інформацією та додавати в обране.
Дані надходять із [PokéAPI](https://pokeapi.co/docs/v2) — відкритого REST API без ключа.

- Застосунок на Vercel: **[Адреса](https://pokeapi-orpin.vercel.app/)**

## Як запустити локально

Потрібен Node.js 22.22 або новіший.

```bash
npm install
npm run dev
```

| Команда                | Що робить              |
| ---------------------- | ---------------------- |
| `npm run dev`          | сервер розробки        |
| `npm run build`        | збірка в `dist`        |
| `npm run preview`      | перегляд збірки        |
| `npm run lint`         | перевірка ESLint       |
| `npm run format`       | форматування Prettier  |
| `npm run format:check` | перевірка форматування |

Адреса API задана у файлі `.env` змінною `VITE_API_URL`. Це публічне значення, не секрет.

## Маршрути

| Шлях           | Сторінка                                               |
| -------------- | ------------------------------------------------------ |
| `/`            | каталог; фільтри в адресі: `/?q=char&type=fire&page=1` |
| `/pokemon/:id` | детальна інформація                                    |
| `/favorites`   | обране                                                 |
| `*`            | сторінка 404                                           |

## Дерево компонентів

```mermaid
flowchart TD
  App --> Header
  App --> CatalogPage
  App --> DetailsPage
  App --> FavoritesPage
  App --> NotFoundPage
  CatalogPage --> FilterForm
  CatalogPage --> PokemonResults
  PokemonResults --> PokemonList
  PokemonResults --> Pagination
  PokemonResults --> Status["Loader / ErrorMessage / EmptyMessage"]
  FavoritesPage --> PokemonList
  FavoritesPage --> EmptyMessage
  PokemonList --> PokemonCard["PokemonCard × N"]
  PokemonCard --> FavoriteButton
  DetailsPage --> PokemonDetails
  PokemonDetails --> FavoriteButton
  PokemonDetails --> StatList
  PokemonDetails --> Status
```

## Що зроблено

**Рівень E**

- Власні компоненти, які отримують дані через пропси.
- `useState` для обраного, полів форми й стану запитів.
- `useEffect` зберігає обране в `localStorage` і змінює заголовок вкладки.
- Керована форма пошуку; список зі стабільним ключем `pokemon.id`.
- ESLint і Prettier проходять без помилок.

**Рівень D**

- React Router: кілька маршрутів, маршрут із параметром `:id`, сторінка 404.
- `vercel.json` із rewrite, щоб прямі посилання працювали після оновлення сторінки.
- Усі запити — в окремому модулі `src/api/pokemon.js`.
- Список з ендпоінтів `/pokemon` і `/type/{type}`, деталі — з `/pokemon/{id}`.
- Стани завантаження, помилки (з кнопкою «Повторити») і порожнього результату.
- Запити скасовуються через `AbortController` у `useEffect`.
