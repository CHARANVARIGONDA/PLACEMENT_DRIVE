import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ allowedRoles }) {
    const { user } = useAuth();

    // 1. Not logged in -> send to Login
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // 2. Role check -> redirect unauthorized role to their own portal
    const userRole = user.role || "student";
    if (allowedRoles && !allowedRoles.includes(userRole)) {
        const roleHome = {
            student: "/dashboard",
            coordinator: "/coordinator",
            admin: "/admin",
        };
        return <Navigate to={roleHome[userRole] || "/login"} replace />;
    }

    return <Outlet />;
}
