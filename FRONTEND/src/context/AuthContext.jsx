import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem("user");
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    const login = (userData) => {
        const normalizedUser = {
            ...userData,
            role: userData?.role || "student",
        };
        localStorage.setItem("user", JSON.stringify(normalizedUser));
        setUser(normalizedUser);
    };

    const logout = async () => {
        try {
            await fetch("http://localhost:3000/api/logout", {
                method: "POST",
                credentials: "include",
            });
        } catch (err) {
            console.error("Logout request failed:", err);
        }
        localStorage.removeItem("user");
        localStorage.removeItem("authToken");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
