const projectModel = require("../models/projectModel");

// CREATE PROJECT
exports.createProject = (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const userId = req.user.id; // coming from auth middleware

  projectModel.createProject(userId, title, description, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error creating project" });
    }

    res.status(201).json({
      message: "Project created successfully",
      projectId: result.insertId
    });
  });
};

// GET USER PROJECTS
exports.getUserProjects = (req, res) => {
  const userId = req.user.id;

  projectModel.getProjectsByUser(userId, (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching projects" });
    }

    res.status(200).json(results);
  });
};