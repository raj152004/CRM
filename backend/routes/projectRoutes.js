const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectCtrl");
const { protect } = require("../middleware/authMiddleware");

// Sabhi routes ko 'protect' middleware se secure kar do taaki sirf login user hi access kar sake
router.get("/", protect, projectController.getAllProjects);
router.post("/", protect, projectController.createProject);

module.exports = router;