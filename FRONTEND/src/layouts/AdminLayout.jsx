import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../Sidebar.jsx";
import Navbar from "../Navbar.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminLayout() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const menuItems = [
        { label: "Admin Portal", path: "/admin", icon: "fa-solid fa-shield-halved" },
    ];

    const handleLogout = async () => {
        await logout();
        navigate("/login", { replace: true });
    };

    return (
        <>
            <Sidebar menuItems={menuItems} portalTitle="Admin Portal" onLogout={handleLogout} />
            <Navbar />
            <Outlet />
        </>
    );
}
