import { useEffect, useState } from 'react'
import './pokemon.css'
import PokemonCard from './PokemonCard';
import { FetchApi } from './FetchApi';

export const Pokemon = () => {

    const { pokemon, loading, error } = FetchApi();

    const [search, setSearch] = useState("");
    const [searchPokemon, setSearchPokemon] = useState("");

    const handleSearch = () => {
        return setSearchPokemon(search.trim());
    }

    const handleClear = () => {
        setSearch("");
        setSearchPokemon("");
    }

    const searchData = pokemon.filter((curPokemon) => {
        return curPokemon.name.toLowerCase().includes(searchPokemon.toLowerCase());
    })

    return (
        <div className="pokemon-container">
            <header>
                <h1>Pokemon World</h1>
            </header>
            <div className='search-container'>
                <input
                    type="text"
                    placeholder='search pokemon here...'
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value)
                        // setSearchPokemon(e.target.value.trim())
                    }}
                    onKeyDown={(e) => {
                        if (e.key == 'Enter') {
                            handleSearch();
                        }
                    }}
                />
                {(search) &&
                    <button onClick={handleClear}>clear</button>
                }
                <button onClick={handleSearch}>Search</button>
            </div>

            <div className="pokemon-grid">
                {/* {pokemon.map((curPokemon) => { */}
                {loading ? (
                    <div className="loading-container">
                        <div className="pokemon-loader">
                            <div className="loader-ball"></div>
                        </div>

                        <h2>Loading Pokémon...</h2>
                        <p>Getting your Pokémon ready!</p>
                    </div>
                ) : error ? (
                    <h2 className="loading error">{error.message}</h2>
                ) : searchData.length > 0 ? (
                    searchData.map((curPokemon) => (
                        <PokemonCard
                            key={curPokemon.id}
                            curPokemon={curPokemon}
                        />
                    ))
                ) : (
                    <h2>No Pokémon Found!</h2>
                )}
            </div>
        </div>
    );
};

