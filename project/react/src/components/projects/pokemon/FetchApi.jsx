import { useState, useEffect } from "react";


export const FetchApi = () => {

    const [pokemon, setpokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const API = "https://pokeapi.co/api/v2/pokemon";

    const fetchAPI = async () => {
        try {
            const res = await fetch(API);
            const data = await res.json();

            const detailedPokemons = await Promise.all(data.results.map(async (curPokemon) => {
                const res = await fetch(curPokemon.url);
                const data = await res.json();
                return data
            })
            );

            console.log(detailedPokemons);

            await new Promise((resolve) => {
                setTimeout(resolve, 1000);
            });
            setpokemon(detailedPokemons);
            setLoading(false);

        } catch (error) {
            setError(error);
            setLoading(false);
        }
    }


    useEffect(() => {
        fetchAPI();
    }, []);

    return { pokemon, loading, error }
}
