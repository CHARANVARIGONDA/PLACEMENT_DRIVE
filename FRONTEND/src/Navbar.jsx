import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "./assets/logo.png";

export default function Navbar() {
    return (
        <header className="navbar-wrapper">
            <div className="navbar">
                {/* 1. Logo & Brand Title */}
                <div className="nav-logo">
                    <div className="logo">
                        <img src={logo} alt="Placement Drive Logo" />
                    </div>
                    <div className="title">
                        <h2>Placement Drive</h2>
                    </div>
                </div>

                {/* 2. Navigation Links */}
                <div className="components">
                    <Link to="/Dashboard" className="component-item">Dashboard</Link>
                    <Link to="/Placementdrive" className="component-item">Placement Drives</Link>
                    <Link to="/Applications" className="component-item">Applications</Link>
                    <Link to="/studentprofile" className="component-item">Student Profile</Link>
                    <Link to="/Analytics" className="component-item">Analytics</Link>
                </div>

                {/* 3. User Profile Icon */}
                <div className="third-box">
                    <div className="profile-icon">
                        <i className="fa-solid fa-user"></i>
                    </div>
                </div>
            </div>
        </header>
    );
}
