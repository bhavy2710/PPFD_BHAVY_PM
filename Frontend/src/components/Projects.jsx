import React, { useEffect, useState } from "react";
import API, { setToken } from "../services/api";
import { motion } from "framer-motion";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // ✅ set token first
    const token = localStorage.getItem("token");
    if (token) {
      setToken(token);
    }

    fetchProjects();
  }, []);

  async function fetchProjects() {
    try {
      const res = await API.get("/projects");
      setProjects(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load projects ❌");
    }
  }

  return (
    <div>
      <h2>Projects</h2>

      {projects.map((p, index) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          style={{
            border: "1px solid #ccc",
            padding: 10,
            marginBottom: 10,
            borderRadius: 8
          }}
        >
          <strong>{p.title}</strong>
          <p>{p.description}</p>
        </motion.div>
      ))}
    </div>
  );
}