import { useState } from "react";
import SearchBar from "./SearchBar";
import PokemonCard from "./PokemonCard";

function PokeApp() {
  const [input, setInput] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchPokemon = async () => {
    if (!input) return;

    setLoading(true);
    setPokemon(null);
    setError("");

    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${input.toLowerCase()}`
      );

      if (!response.ok) {
        throw new Error("Pokémon not found");
      }

      const data = await response.json();

      // Format the Pokémon name
      const name =
        data.name.charAt(0).toUpperCase() + data.name.slice(1).toLowerCase();

      const image = data.sprites.front_default;

      const abilities = data.abilities.map(
        (item) => item.ability.name
      );

      const types = data.types.map(
        (item) => item.type.name
      );

      // Save result
      setPokemon({
        name,
        image,
        abilities,
        types,
      });

    } catch (err) {
      setError("Pokémon not found. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="container d-flex flex-column align-items-center mt-5">

      <h1 className="text-center mb-4">Pokémon Lookup</h1>

      <SearchBar
        input={input}
        setInput={setInput}
        onSearch={fetchPokemon}
        loading={loading}
      />

      {error && <p className="text-danger">{error}</p>}

      <PokemonCard pokemon={pokemon} />
    </div>
  );
}

export default PokeApp;