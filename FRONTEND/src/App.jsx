import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import Login from "./authenticationpages/Login";
import Signup from "./authenticationpages/Signup";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";
import Mainpage from "./pages/mainpage";
import Studentprofile from "./pages/Studentprofile";
import Joblist from "./pages/jobslist.jsx";
import MyApplications from "./pages/MyApplications.jsx";
import CoordinatorDashboard from "./pages/CoordinatorDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
const menuItems = [
  { label: "Dashboard", path: "/dashboard", icon: "fa-solid fa-table-cells-large" },
  { label: "My Profile", path: "/profile", icon: "fa-regular fa-user" },
  { label: "Placement Drives", path: "/drives", icon: "fa-solid fa-briefcase" },
  { label: "My Applications", path: "/applications", icon: "fa-regular fa-file-lines" },
  { label: "Coordinator Portal", path: "/coordinator", icon: "fa-solid fa-user-tie" },
  { label: "Admin Portal", path: "/admin", icon: "fa-solid fa-shield-halved" },
];

function App() {
  const location = useLocation();
  const hideNavRoutes = ["/", "/login", "/signup"];
  const showShell = !hideNavRoutes.includes(location.pathname.toLowerCase());

  return (
    <>
      {showShell && (
        <>
          <Sidebar menuitems={menuItems} portaltitle={"Student Portal"} />
          <Navbar />
        </>
      )}

      <Routes>
        {/* Auth Pages */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Student Portal Pages */}
        <Route path="/dashboard" element={<Mainpage />} />
        <Route path="/drives" element={<Joblist />} />
        <Route path="/applications" element={<MyApplications />} />
        <Route path="/profile" element={<Studentprofile />} />

        {/* Coordinator & Admin Pages */}
        <Route path="/coordinator" element={<CoordinatorDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </>
  );
}

export default App;
