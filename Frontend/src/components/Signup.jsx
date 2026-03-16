import React, { useState } from "react";
import API from "../services/api";

export default function Signup({ setToken }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const doSignup = async () => {
    try {
      const res = await API.post("/auth/signup", { name, email, password });
      const token = res.data.token;
      if (token) {
        localStorage.setItem("token", token);
        setToken(token);
        API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        window.location.href = "/projects";
      } else {
        alert("Signup failed");
      }
    } catch (e) {
      console.error(e);
      alert("Signup error (maybe email exists).");
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Signup</h2>
      <div>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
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
      <button onClick={doSignup}>Signup</button>
    </div>
  );
}