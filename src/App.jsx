import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import "./App.css";

// Login Component
const Login = ({ setAuth }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Hardcoded credentials
    if (username === "student" && password === "1234") {
      setAuth(true);
      navigate("/dashboard");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="center-container">
      <div className="login-box">
        <h2>Student Portal Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
};

// Dashboard Component
const Dashboard = ({ setAuth }) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    setAuth(false);
    navigate("/");
  };

  return (
    <div className="center-container">
      <div className="dashboard-box">
        <h2>Welcome to the Student Dashboard!</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

// Protected Route
const ProtectedRoute = ({ auth, children }) => {
  if (!auth) return <Navigate to="/" />;
  return children;
};

function App() {
  const [auth, setAuth] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login setAuth={setAuth} />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute auth={auth}>
              <Dashboard setAuth={setAuth} />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;


