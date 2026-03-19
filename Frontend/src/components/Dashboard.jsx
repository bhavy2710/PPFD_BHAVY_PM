import { useEffect, useState } from "react";
import API, { setToken } from "../services/api";

function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // ✅ set token on load
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setToken(token);
    }
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await API.get("/projects");
      setProjects(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load projects ❌");
    }
  };

  const addProject = async () => {
    try {
      await API.post("/projects", { title, description });

      setTitle("");
      setDescription("");

      loadProjects();
    } catch (err) {
      console.error(err);
      alert("Error adding project ❌");
    }
  };

  const deleteProject = async (id) => {
    try {
      await API.delete(`/projects/${id}`);
      loadProjects();
    } catch (err) {
      console.error(err);
      alert("Error deleting project ❌");
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl mb-4">Project Dashboard</h1>

      <div className="mb-4">
        <input
          className="border p-2 mr-2"
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-2 mr-2"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          className="bg-blue-500 text-white p-2"
          onClick={addProject}
        >
          Add
        </button>
      </div>

      {projects.map((p) => (
        <div
          key={p.id}
          className="border p-3 mb-2 flex justify-between"
        >
          <div>
            <h2 className="font-bold">{p.title}</h2>
            <p>{p.description}</p>
          </div>

          <button
            className="bg-red-500 text-white px-3"
            onClick={() => deleteProject(p.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;