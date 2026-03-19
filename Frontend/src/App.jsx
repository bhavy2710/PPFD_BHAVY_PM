import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Projects from "./components/Projects";
import Login from "./components/Login";
import Signup from "./components/Signup";
import CreateProject from "./components/CreateProject";

import { setToken as apiSetToken } from "./services/api";

// Page animation wrapper
function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [token, setTok] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setTok(savedToken);
      apiSetToken(savedToken);
    }
  }, []);

  useEffect(() => {
    if (token) {
      apiSetToken(token);
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setTok("");
    apiSetToken("");
    navigate("/");
  };

  return (
    <div className="container">
      <nav style={{ marginBottom: 20 }}>
        <img
          src="/logo.png"
          alt="Project Logo"
          style={{ width: "40px", marginRight: "10px" }}
        />

        <Link to="/">Home</Link> |{" "}
        <Link to="/projects">Projects</Link>

        {token && (
          <>
            {" | "}
            <Link to="/create">Create Project</Link>
          </>
        )}

        {token ? (
          <button onClick={handleLogout} style={{ marginLeft: 10 }}>
            Logout
          </button>
        ) : (
          <>
            {" | "}
            <Link to="/login">Login</Link> |{" "}
            <Link to="/signup">Signup</Link>
          </>
        )}
      </nav>

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageWrapper>
                <h2>Welcome to PPFD 🚀</h2>
              </PageWrapper>
            }
          />

          <Route
            path="/projects"
            element={
              <PageWrapper>
                <Projects />
              </PageWrapper>
            }
          />

          <Route
            path="/login"
            element={
              <PageWrapper>
                <Login setToken={setTok} />
              </PageWrapper>
            }
          />

          <Route
            path="/signup"
            element={
              <PageWrapper>
                <Signup setToken={setTok} />
              </PageWrapper>
            }
          />

          <Route
            path="/create"
            element={
              <PageWrapper>
                {token ? <CreateProject /> : <h3>Please login first 🔒</h3>}
              </PageWrapper>
            }
          />
        </Routes>
      </AnimatePresence>
    </div>
  );
}