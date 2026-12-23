
const PokemonCard = ({ curPokemon }) => {
    return (
        <>
            <div className="pokemon-card">
                <div className="pokemon-background"></div>

                <div className="pokemon-content">

                    <h3>#{curPokemon.id}</h3>

                    <img
                        src={curPokemon.sprites.other["official-artwork"].front_default}
                        alt={curPokemon.name}
                    />

                    <h2>{curPokemon.name}</h2>

                    {/* Pokemon Types */}
                    <div className="pokemon-types">
                        {curPokemon.types.map((type) => (
                            <span key={type.type.name}>
                                {type.type.name}
                            </span>
                        ))}
                    </div>

                    {/* Pokemon Details */}
                    <div className="pokemon-details">
                        <p>
                            Height
                            <span>{curPokemon.height}</span>
                        </p>

                        <p>
                            Weight
                            <span>{curPokemon.weight}</span>
                        </p>
                    </div>

                </div>
            </div>
        </>
    );
};

export default PokemonCard;
