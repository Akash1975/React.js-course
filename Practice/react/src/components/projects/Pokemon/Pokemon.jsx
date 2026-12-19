
import { useEffect, useState } from "react";
import "./pokemon.css";

const Pokemon = () => {
    const [apiData, setApiData] = useState(null);
    const [loading, setLoading] = useState(true);

    const API = "https://pokeapi.co/api/v2/pokemon/pikachu";

    const fetchAPI = () => {
        fetch(API)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch Pokémon");
                }
                return res.json();
            })
            .then((data) => {
                setApiData(data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchAPI();
    }, []);

    if (loading) {
        return <h2 className="loading">Loading Pokémon...</h2>;
    }

    if (!apiData) {
        return <h2 className="loading">Something went wrong!</h2>;
    }

    return (
        <div className="pokemon-container">

            <h1>Let's Catch Pokémon</h1>

            <div className="pokemon-card">

                <div className="pokemon-background"></div>

                <div className="pokemon-content">

                    <img
                        src={apiData.sprites.other["official-artwork"].front_default}
                        alt={apiData.name}
                    />

                    <h2>{apiData.name}</h2>

                    <h3>ID: {apiData.id}</h3>

                </div>

            </div>

        </div>
    );
};

export default Pokemon;
