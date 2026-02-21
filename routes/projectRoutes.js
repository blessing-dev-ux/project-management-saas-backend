const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");
const authMiddleware = require("../middleware/authMiddleware");

// Create project (Protected)
router.post("/", authMiddleware, projectController.createProject);

// Get all projects of logged in user (Protected)
router.get("/", authMiddleware, projectController.getUserProjects);

module.exports = router;