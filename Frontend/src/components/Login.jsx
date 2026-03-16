import React, { useState } from "react";
import API from "../services/api";

export default function Login({ setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const doLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      const token = res.data.token;
      if (token) {
        localStorage.setItem("token", token);
        setToken(token);
        API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        window.location.href = "/projects";
      } else {
        alert("Login failed");
      }
    } catch (e) {
      console.error(e);
      alert("Invalid credentials or server error");
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Login</h2>
      <div>
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button onClick={doLogin}>Login</button>
    </div>
  );
}