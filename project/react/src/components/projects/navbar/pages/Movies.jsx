import { useLoaderData } from "react-router-dom";
import { Card } from "../UI/Card";
import "../style/movies.css";

const Movies = () => {
    const moviesData = useLoaderData();

    return (
        <div className="movies-container">
            <h1 className="movies-title">Explore Movies</h1>

            <ul className="movies-grid">
                {moviesData.Search.map((curMovie) => {
                    return (
                        <Card
                            key={curMovie.imdbID}
                            curMovie={curMovie}
                        />
                    );
                })}
            </ul>
        </div>
    );
};

export default Movies;