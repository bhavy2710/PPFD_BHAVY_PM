import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import Projects from "./components/Projects";
import Login from "./components/Login";
import Signup from "./components/Signup";
import { setToken } from "./services/api";

function App() {
  const [token, setTok] = useState(localStorage.getItem("token") || null);

  useEffect(() => {
    setToken(token);
  }, [token]);

  return (
    <BrowserRouter>
      <nav style={{ padding: 12, background: "#1f2937", color: "white" }}>
        <Link to="/" style={{ marginRight: 12, color: "white" }}>Home</Link>
        <Link to="/projects" style={{ marginRight: 12, color: "white" }}>Projects</Link>
        {!token ? (
          <>
            <Link to="/login" style={{ marginRight: 12, color: "white" }}>Login</Link>
            <Link to="/signup" style={{ color: "white" }}>Signup</Link>
          </>
        ) : (
          <button
            onClick={() => {
              localStorage.removeItem("token");
              setTok(null);
              setToken(null);
              window.location.href = "/";
            }}
            style={{ marginLeft: 12 }}
          >
            Logout
          </button>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<div style={{ padding: 16 }}>Welcome to Project Manager</div>} />
        <Route path="/login" element={<Login setToken={setTok} />} />
        <Route path="/signup" element={<Signup setToken={setTok} />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;