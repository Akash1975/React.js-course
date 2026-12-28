
import { useLoaderData, NavLink } from "react-router-dom"
import '../style/movieDetails.css'

export const MoviesDetails = () => {

    const movieData = useLoaderData();
    console.log(movieData);

    return (
        <>
            <div className="details-container">

                <div className="details-card">

                    <div className="details-poster">
                        <img
                            src={movieData.Poster}
                            alt={movieData.Title}
                        />
                    </div>

                    <div className="details-info">

                        <h2>{movieData.Title}</h2>

                        <div className="details-rating">
                            <span> IMDb Rating: ⭐ {movieData.imdbRating}</span>
                            <span> {movieData.imdbVotes} Votes</span>
                        </div>

                        <p><span>Year:</span> {movieData.Year}</p>
                        <p><span>Released:</span> {movieData.Released}</p>
                        <p><span>Rated:</span> {movieData.Rated}</p>
                        <p><span>Runtime:</span> {movieData.Runtime}</p>
                        <p><span>Genre:</span> {movieData.Genre}</p>
                        <p><span>Type:</span> {movieData.Type}</p>

                        <NavLink to='/movies'>
                            <button className="details-btn">
                                Go Back
                            </button>
                        </NavLink>

                    </div>

                </div>

                {/* Movie Plot */}

                <div className="details-section">
                    <h2>Movie Overview</h2>
                    <p>{movieData.Plot}</p>
                </div>

                {/* Cast and Crew */}

                <div className="details-section">
                    <h2>Cast & Crew</h2>

                    <p><span>Actors:</span> {movieData.Actors}</p>
                    <p><span>Director:</span> {movieData.Director}</p>
                    <p><span>Writer:</span> {movieData.Writer}</p>
                    <p><span>Production:</span> {movieData.Production}</p>
                </div>

                {/* Additional Information */}

                <div className="details-section">
                    <h2>Additional Information</h2>

                    <p><span>Country:</span> {movieData.Country}</p>
                    <p><span>Language:</span> {movieData.Language}</p>
                    <p><span>Awards:</span> {movieData.Awards}</p>
                    <p><span>Box Office:</span> {movieData.BoxOffice}</p>
                    <p><span>DVD:</span> {movieData.DVD}</p>
                    <p><span>Website:</span> {movieData.Website}</p>
                    <p><span>Metascore:</span> {movieData.Metascore}</p>
                    <p><span>IMDb ID:</span> {movieData.imdbID}</p>
                </div>

                {/* Ratings */}

                <div className="details-section">
                    <h2>Ratings</h2>

                    {movieData.Ratings?.length > 0 ? (
                        movieData.Ratings.map((curRating, index) => (
                            <p key={index}>
                                <span>{curRating.Source}:</span> {curRating.Value}
                            </p>
                        ))
                    ) : (
                        <p>No ratings available</p>
                    )}
                </div>

            </div>
        </>
    )
}
