import express from "express";
import auth from "../middleware/auth.js";
import { Project } from "../models/index.js";

const router = express.Router();

// Get all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.findAll();
    res.json(projects);
  } catch (err) {
    res.status(500).json({
      message: "Failed",
      error: err.message
    });
  }
});

// Create project
router.post("/", auth, async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title required" });
    }

    const project = await Project.create({
      title,
      description,
      ownerId: req.user.id
    });

    res.status(201).json(project);

  } catch (err) {
    res.status(500).json({
      message: "Failed",
      error: err.message
    });
  }
});

export default router;