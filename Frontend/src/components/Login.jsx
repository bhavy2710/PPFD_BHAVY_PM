import React, { useState } from "react";
import API, { setToken } from "../services/api";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Login({ setToken: setAppToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  async function handle(e) {
    e.preventDefault();

    try {
      // ✅ FIXED ROUTE
      const res = await API.post("/login", { email, password });

      const token = res.data.token;

      // ✅ store token
      localStorage.setItem("token", token);

      // ✅ set token globally (VERY IMPORTANT)
      setToken(token);

      // also update app state if needed
      if (setAppToken) setAppToken(token);

      navigate("/projects");

    } catch (error) {
      console.error(error);
      setErr(error.response?.data?.message || error.message);
    }
  }

  return (
  <motion.div
    initial={{ scale: 0.8, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.3 }}
    style={{
      maxWidth: 400,
      margin: "auto",
      padding: 20,
      border: "1px solid #ddd",
      borderRadius: 10,
      background: "#fff"
    }}
  >
    <h3 style={{ marginBottom: 15 }}>Login</h3>

    <form onSubmit={handle}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          display: "block",
          width: "100%",
          marginBottom: 10,
          padding: 8
        }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          display: "block",
          width: "100%",
          marginBottom: 10,
          padding: 8
        }}
      />

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          width: "100%",
          padding: 10,
          background: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: 5,
          cursor: "pointer"
        }}
      >
        Login
      </motion.button>
    </form>

    {err && <p style={{ color: "red", marginTop: 10 }}>{err}</p>}
  </motion.div>
);