import { Routes, Route } from "react-router-dom";
import "./App.css";
import Login from "./authenticationpages/Login";
import Signup from "./authenticationpages/Signup";
import Mainpage from "./pages/mainpage";
import Studentprofile from "./pages/Studentprofile";
import Joblist from "./pages/jobslist.jsx";
import MyApplications from "./pages/MyApplications.jsx";
import CoordinatorDashboard from "./pages/CoordinatorDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import CoordinatorLayout from "./layouts/CoordinatorLayout.jsx";
import StudentLayout from "./layouts/StudentLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <Routes>
      {/* Public Auth Pages */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected Student Portal Pages */}
      <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
        <Route element={<StudentLayout />}>
          <Route path="/dashboard" element={<Mainpage />} />
          <Route path="/drives" element={<Joblist />} />
          <Route path="/applications" element={<MyApplications />} />
          <Route path="/profile" element={<Studentprofile />} />
        </Route>
      </Route>

      {/* Protected Coordinator Portal Pages */}
      <Route element={<ProtectedRoute allowedRoles={["coordinator"]} />}>
        <Route element={<CoordinatorLayout />}>
          <Route path="/coordinator" element={<CoordinatorDashboard />} />
        </Route>
      </Route>

      {/* Protected Admin Portal Pages */}
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
