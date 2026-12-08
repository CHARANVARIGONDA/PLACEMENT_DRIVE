import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../Sidebar.jsx";
import Navbar from "../Navbar.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function CoordinatorLayout() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const menuItems = [
        { label: "Coordinator Portal", path: "/coordinator", icon: "fa-solid fa-user-tie" },
    ];

    const handleLogout = async () => {
        await logout();
        navigate("/login", { replace: true });
    };

    return (
        <>
            <Sidebar menuItems={menuItems} portalTitle="Coordinator Portal" onLogout={handleLogout} />
            <Navbar />
            <Outlet />
        </>
    );
}
