
import Sidebar from "../Sidebar.jsx";
import { Outlet } from "react-router-dom";

export default function StudentLayout() {
    return (
        <>
            <Sidebar menuItems={...} portalTitle="Student Portal" onLogout={...} />
            <Navbar />
            <Outlet />   {/* 👈 Whatever child route matches the URL renders RIGHT HERE! */}
        </>
    );
}