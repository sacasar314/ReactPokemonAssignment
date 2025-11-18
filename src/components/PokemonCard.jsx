function PokemonCard({ pokemon }) {
  if (!pokemon) return null;

  return (
    <div className="card mt-4 p-3 shadow-sm" style={{ width: "22rem" }}>
      <h2 className="text-center">{pokemon.name}</h2>

      <img
        src={pokemon.image}
        alt={pokemon.name}
        className="card-img-top p-3"
        style={{ width: "200px", margin: "auto" }}
      />

      <div className="card-body">
        <h4>Abilities</h4>
        <ul>
          {pokemon.abilities.map((ability, index) => (
            <li key={index}>{ability}</li>
          ))}
        </ul>

        <h4>Types</h4>
        <ul>
          {pokemon.types.map((type, index) => (
            <li key={index}>{type}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default PokemonCard;