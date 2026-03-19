import React, { useState } from "react";
import API, { setToken } from "../services/api";

export default function Signup({ setToken: setAppToken }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function handle(e) {
    e.preventDefault();

    try {
      // ✅ FIXED ROUTE
      const res = await API.post("/signup", {
        name,
        email,
        password
      });

      const token = res.data.token;

      // ✅ store token
      localStorage.setItem("token", token);

      // ✅ set token globally
      setToken(token);

      // optional app-level state
      if (setAppToken) setAppToken(token);

      // ✅ redirect
      window.location.href = "/projects";

    } catch (error) {
      console.error(error);
      setErr(error.response?.data?.message || error.message);
    }
  }

  return (
    <div style={{ maxWidth: 420 }}>
      <h3>Signup</h3>

      <form onSubmit={handle}>
        <label>Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Signup</button>
      </form>

      {err && <div style={{ color: "red" }}>{err}</div>}
    </div>
  );
}