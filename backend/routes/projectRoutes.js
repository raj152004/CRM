const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectCtrl");
const { protect } = require("../middleware/authMiddleware");
router.get("/", protect, projectController.getAllProjects);
router.post("/", protect, projectController.createProject);

module.exports = router;