import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";


export default function Sidebar({ menuItems = [], portalTitle = "Student Portal" }) {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const handleLogoutClick = () => {
        setIsOpen(false);
        if (onLogout) {
            onLogout();
        } else {
            navigate("/login");
        }
    };

    return (
        <>
            {/* Open Sidebar Trigger Button (Visible when sidebar is closed) */}
            {!isOpen && (
                <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    title="Open Sidebar"
                    className="fixed top-5 left-5 z-40 w-10 h-10 rounded-full bg-white border border-[#EFE9E1] text-[#8D471C] hover:bg-[#FAF6F1] flex items-center justify-center shadow-sm cursor-pointer transition-colors"
                >
                    <i className="fa-solid fa-bars text-sm"></i>
                </button>
            )}

            {/* Dark Backdrop (Closes sidebar when clicking outside) */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 bg-black/20 z-40 transition-opacity"
                />
            )}

            {/* Slide-out Sidebar */}
            <aside
                className={`fixed top-0 left-0 h-screen w-64 bg-white border-r border-[#EFE9E1] z-50 flex flex-col transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {/* Header: Brand + Collapse (<) Button */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-[#F2ECE5]">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#8D471C] text-white flex items-center justify-center text-sm shrink-0">
                            <i className="fa-solid fa-sun"></i>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-extrabold text-[#1A1715] leading-tight">
                                DriveDesk
                            </span>
                            <span className="text-[11px] text-[#78716C] leading-tight">
                                {portalTitle}
                            </span>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        title="Close Sidebar"
                        className="w-7 h-7 rounded-lg hover:bg-[#FAF6F1] text-[#78716C] hover:text-[#1A1715] flex items-center justify-center cursor-pointer transition-colors"
                    >
                        <i className="fa-solid fa-chevron-left text-xs"></i>
                    </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-col gap-1.5 px-3 py-4 flex-1">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold no-underline transition-colors ${isActive
                                    ? "bg-[#F3EFE8] text-[#8D471C] font-bold"
                                    : "text-[#57534E] hover:bg-[#FAF6F1] hover:text-[#1A1715]"
                                }`
                            }
                        >
                            <i className={`${item.icon} w-4 text-center text-sm`}></i>
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
                <div className="p-3 border-t border-[#F2ECE5]">
                    <button
                        type="button"
                        onClick={handleLogoutClick}
                        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#57534E] hover:bg-[#FEF2F2] hover:text-[#DC2626] cursor-pointer transition-colors">
                        <i className="fa-solid fa-right-from-bracket w-4 text-center text-sm"></i>
                        <span>Logout</span>
                    </button>
                </div>
            </aside>
        </>
    );
}
