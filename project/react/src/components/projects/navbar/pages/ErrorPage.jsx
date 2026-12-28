
import { useRouteError, NavLink, useNavigate } from "react-router-dom";
import '../style/error.css'

export const ErrorPage = () => {
    const navigate = useNavigate();

    const error = useRouteError();

    const handleBack = () => {
        navigate(-1);
    }

    return (
        <div className="error-page">

            <div className="error-content">

                <h1 className="error-number">
                    {error.status === 404 ? "404" : "Oops!"}
                </h1>

                <div className="error-icon">
                    <span>😕</span>
                </div>

                <h2>
                    {error.status === 404
                        ? "Page Not Found!"
                        : "Something Went Wrong!"}
                </h2>

                <p>
                    Sorry, the page you are looking for doesn't exist
                    or has been moved. Let's get you back on track!
                </p>

                {/* <NavLink to="/" className="home-btn">
                    <span>←</span> Back to Home
                </NavLink> */}

                <button className="home-btn" onClick={handleBack}>Go Back</button>

            </div>

        </div>
    );
};
