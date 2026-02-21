const db = require("../config/db");

const createProject = (userId, title, description, callback) => {
  const sql =
    "INSERT INTO projects (user_id, title, description) VALUES (?, ?, ?)";
  db.query(sql, [userId, title, description], callback);
};

const getProjectsByUser = (userId, callback) => {
  const sql = "SELECT * FROM projects WHERE user_id = ?";
  db.query(sql, [userId], callback);
};

module.exports = {
  createProject,
  getProjectsByUser
};