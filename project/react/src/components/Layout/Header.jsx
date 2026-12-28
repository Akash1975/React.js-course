import "../projects/navbar/style/header.css";
import { NavLink } from 'react-router-dom'

export const Header = () => {
    return (
        <>
            <header className="main-header">

                {/* Top Navbar */}
                <div className="top-navbar">
                    <p>Get Akash Membership. 30-day return or refund guarantee.</p>

                    <div className="auth-links">
                        <NavLink href="#">SIGN IN</NavLink>
                        <NavLink href="#">SIGN UP</NavLink>
                    </div>
                </div>

                {/* Main Navbar */}
                <nav className="navbar">

                    <div className="logo">
                        <NavLink to="/">Dhaigude Filx</NavLink>
                    </div>

                    <ul className="nav-links">
                        <li>
                            <NavLink to="/" end>HOME</NavLink>
                        </li>

                        <li>
                            <NavLink to="/about">ABOUT</NavLink>
                        </li>

                        <li>
                            <NavLink to="/movies">MOVIES</NavLink>
                        </li>

                        <li>
                            <NavLink to="/contact">CONTACT</NavLink>
                        </li>
                    </ul>

                </nav>

            </header>

        </>
    )
}