import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";
import logo from "./assets/logo.png";

export default function Navbar() {
    return (
        <header className="navbar-wrapper">
            <div className="navbar">
                {/* 1. Logo & Brand Title */}
                <Link to="/dashboard" className="nav-logo" style={{ textDecoration: "none" }}>
                    <div className="logo">
                        <img src={logo} alt="Placement Drive Logo" />
                    </div>
                    <div className="title">
                        <h2>Placement Drive</h2>
                    </div>
                </Link>

                {/* 2. Navigation Links */}
                <div className="components">
                    <NavLink to="/dashboard" className="component-item">Dashboard</NavLink>
                    <NavLink to="/drives" className="component-item">Placement Drives</NavLink>
                    <NavLink to="/applications" className="component-item">Applications</NavLink>
                    <NavLink to="/profile" className="component-item">Student Profile</NavLink>
                    <NavLink to="/coordinator" className="component-item">Coordinator</NavLink>
                    <NavLink to="/admin" className="component-item">Admin</NavLink>
                </div>

                {/* 3. User Profile Icon */}
                <div className="third-box">
                    <Link to="/profile" className="profile-icon" title="Student Profile">
                        <i className="fa-solid fa-user"></i>
                    </Link>
                </div>
            </div>
        </header>
    );
}
