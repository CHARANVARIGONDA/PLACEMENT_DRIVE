import { Routes, Route } from "react-router-dom";
import './App.css';
import Login from "./authenticationpages/Login";
import Signup from "./authenticationpages/Signup";
import Dashboard from "./authenticationpages/Dashboard";
import Navbar from "./Navbar.jsx";
import Mainpage from "./pages/mainpage";
function App() {
  return (
    <>
      <Navbar />
      <Mainpage />
    </>

    // <Routes>
    //   <Route path="/" element={<Login />} />
    //   <Route path="/login" element={<Login />} />
    //   <Route path="/signup" element={<Signup />} />
    //   <Route path="/dashboard" element={<Dashboard />} />
    // </Routes>
  );
}

export default App;
