import React, { useState, useEffect } from "react";
import API, { setToken } from "../services/api";

export default function CreateProject() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // ✅ Set token when component loads
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setToken(token);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/projects", {
        title,
        description,
      });

      console.log("Project Created:", res.data);

      alert("Project Created Successfully ✅");

      setTitle("");
      setDescription("");

    } catch (err) {
      console.error(err);

      if (err.response) {
        alert(err.response.data.message || "Server error ❌");
      } else {
        alert("Network error ❌");
      }
    }
  };

  return (
    <div>
      <h2>Create Project</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <textarea
            placeholder="Project Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <button type="submit">Create</button>
      </form>
    </div>
  );
}