# Pokémon Lookup App (React + Bootstrap)

A simple React application that allows users to search for a Pokémon by name or ID using the PokeAPI. The app demonstrates component-based architecture, API calls with `fetch`, state management with React hooks, Bootstrap styling, and dynamic UI updates.

---

## 🚀 Features

- Search for any Pokémon by **name or ID**
- Displays:
  - Pokémon **name**
  - Pokémon **image**
  - Pokémon **abilities**
  - Pokémon **types**
- Built using:
  - **React**
  - **Bootstrap**
  - **PokeAPI**
- Provides loading feedback (“Searching…”)
- Includes basic error handling (“Pokémon not found”)
- Clean component structure:
  - `SearchBar`
  - `PokemonCard`
  - `PokeApp`
  - `App`

---

## 🎮 How It Works

1. The user enters a Pokémon name or ID in the search box.
2. The app sends a request to: https://pokeapi.co/api/v2/pokemon/{name-or-id}
3. If found:
- The Pokémon’s name, image, abilities, and types are displayed.
4. If not found:
- An error message appears.
5. Bootstrap is used for UI spacing, centering, and styling.

---







