import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../Sidebar.jsx";
import Navbar from "../Navbar.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function StudentLayout() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const menuItems = [
        { label: "Dashboard", path: "/dashboard", icon: "fa-solid fa-table-cells-large" },
        { label: "My Profile", path: "/profile", icon: "fa-regular fa-user" },
        { label: "Placement Drives", path: "/drives", icon: "fa-solid fa-briefcase" },
        { label: "My Applications", path: "/applications", icon: "fa-regular fa-file-lines" },
    ];

    const handleLogout = async () => {
        await logout();
        navigate("/login", { replace: true });
    };

    return (
        <>
            <Sidebar menuItems={menuItems} portalTitle="Student Portal" onLogout={handleLogout} />
            <Navbar />
            <Outlet />
        </>
    );
}
