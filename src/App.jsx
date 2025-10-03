import { BrowserRouter, Routes, Route, NavLink, Navigate, useNavigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import StudentProfile from "./pages/StudentProfile";
import { students } from "./data/students";
import "./styles/layout.css";
import AuthPage from "./pages/userLogin";

// 🔹 PrivateRoute wrapper
function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  // Only treat as valid if it's a non-empty string
  if (!token || token === "undefined" || token === "null" || token.trim() === "") {
    return <Navigate to="/" replace />;
  }
  return children;
}

// 🔹 Sidebar with Logout
function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/"); // back to login page
  };

  return (
    <aside className="sidebar">
      <h2 className="brand">Undergraduation CRM</h2>
      <nav>
        <ul className="nav">
          <li>
            <NavLink
              to="/app/dashboard"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/app/students"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              Students
            </NavLink>
          </li>
        </ul>
      </nav>
      {/* 🔹 Logout button */}
      <button className="logout-button" onClick={handleLogout}>
        Logout
      </button>
    </aside>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route
          path="/app/*"
          element={
            <PrivateRoute>
              <div className="app">
                <Sidebar />
                <main className="main">
                  <Routes>
                    <Route path="dashboard" element={<Dashboard students={students} />} />
                    <Route path="students" element={<Students students={students} />} />
                    <Route path="students/:id" element={<StudentProfile initial={students} />} />
                  </Routes>
                </main>
              </div>
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
