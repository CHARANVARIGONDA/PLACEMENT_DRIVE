import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import logo from "../assets/logo.png";

export default function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const verifySession = async () => {
            try {
                const response = await fetch("http://localhost:3000/api/check-auth", {
                    method: "GET",
                    credentials: "include"
                });
                const data = await response.json();
                if (response.ok && data.user) {
                    setUser(data.user);
                    localStorage.setItem("user", JSON.stringify(data.user));
                } else {
                    localStorage.removeItem("user");
                    navigate("/login");
                }
            } catch {
                const storedUser = localStorage.getItem("user");
                if (storedUser) {
                    setUser(JSON.parse(storedUser));
                } else {
                    navigate("/login");
                }
            }
        };
        verifySession();
    }, [navigate]);

    const handleSignOut = async () => {
        try {
            await fetch("http://localhost:3000/api/logout", {
                method: "POST",
                credentials: "include"
            });
        } catch (err) {
            console.error("Signout error:", err);
        }
        localStorage.removeItem("user");
        localStorage.removeItem("authToken");
        navigate("/login");
    };

    if (!user) return null;

    return (
        <div className="dashboard-container">
            {/* Top Navigation Bar */}
            <header className="dashboard-header">
                <div className="dash-brand">
                    <div className="dash-logo">
                        <img src={logo} alt="DriveDesk Logo" />
                    </div>
                    <div>
                        <h2>DriveDesk</h2>
                        <span className="dash-badge">PLACEMENT CLOUD</span>
                    </div>
                </div>

                <div className="dash-user-controls">
                    <div className="dash-user-meta">
                        <span className="user-name">{user.fullname}</span>
                        <span className="user-roll">{user.rollnumber}</span>
                    </div>
                    <button className="signout-btn" onClick={handleSignOut}>
                        Sign Out
                    </button>
                </div>
            </header>

            {/* Dashboard Content */}
            <main className="dashboard-main">
                {/* Welcome Card */}
                <div className="welcome-banner">
                    <div className="banner-text">
                        <span className="portal-pill">ACTIVE RECRUITMENT CYCLE</span>
                        <h1>Welcome back, {user.fullname}! 👋</h1>
                        <p>
                            You are signed in to the unified campus placement portal. Keep your profile updated for upcoming recruitment drives.
                        </p>
                    </div>
                    <div className="student-badge-box">
                        <div className="badge-item">
                            <span className="badge-title">ROLL NUMBER</span>
                            <span className="badge-value">{user.rollnumber}</span>
                        </div>
                        <div className="badge-item">
                            <span className="badge-title">DEPARTMENT</span>
                            <span className="badge-value">{user.branch}</span>
                        </div>
                        <div className="badge-item">
                            <span className="badge-title">GRADUATION</span>
                            <span className="badge-value">{user.graduationyear || "N/A"}</span>
                        </div>
                    </div>
                </div>

                {/* Dashboard Grid */}
                <div className="dashboard-grid">
                    {/* Active Drives Card */}
                    <div className="dash-card">
                        <div className="card-header">
                            <h3>Upcoming Recruitment Drives</h3>
                            <span className="count-pill">3 Active</span>
                        </div>
                        <div className="drives-list">
                            <div className="drive-item">
                                <div className="drive-icon google">G</div>
                                <div className="drive-info">
                                    <h4>Google Cloud</h4>
                                    <p>Software Engineer (SDE-1) &bull; CTC: 32 LPA</p>
                                </div>
                                <span className="status-badge open">Applications Open</span>
                            </div>

                            <div className="drive-item">
                                <div className="drive-icon microsoft">M</div>
                                <div className="drive-info">
                                    <h4>Microsoft India</h4>
                                    <p>Full Stack Engineer &bull; CTC: 28 LPA</p>
                                </div>
                                <span className="status-badge eligible">Eligible</span>
                            </div>

                            <div className="drive-item">
                                <div className="drive-icon amazon">A</div>
                                <div className="drive-info">
                                    <h4>Amazon AWS</h4>
                                    <p>Cloud Associate Engineer &bull; CTC: 24 LPA</p>
                                </div>
                                <span className="status-badge eligible">Eligible</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats / Application Summary */}
                    <div className="dash-card">
                        <div className="card-header">
                            <h3>Placement Status Overview</h3>
                        </div>
                        <div className="stats-list">
                            <div className="stat-box">
                                <span className="stat-num">0</span>
                                <span className="stat-label">Applications Submitted</span>
                            </div>
                            <div className="stat-box">
                                <span className="stat-num">3</span>
                                <span className="stat-label">Eligible Companies</span>
                            </div>
                            <div className="stat-box">
                                <span className="stat-num">100%</span>
                                <span className="stat-label">Profile Verification</span>
                            </div>
                        </div>
                        <div className="security-note">
                            <span>🔒 Logged in via 2-Factor Email OTP Verification.</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
