import { NavLink } from 'react-router-dom';
import '../style/card.css'

export const Card = ({ curMovie }) => {
    return (
        <li className="movie-card">

            <div className="movie-poster">
                <img
                    src={curMovie.Poster}
                    alt={curMovie.Title}
                />
            </div>

            <div className="movie-info">
                <h2>{curMovie.Title}</h2>

                <p>
                    <span>Year:</span> {curMovie.Year}
                </p>

                <p>
                    <span>Type:</span> {curMovie.Type}
                </p>

                <NavLink to={`/movie/${curMovie.imdbID}`}>
                    <button className="movie-btn">
                        Watch Now
                    </button>
                </NavLink>
            </div>

        </li>
    );
};