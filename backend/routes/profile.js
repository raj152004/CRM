const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const Employee = require("../models/Employee");
const { all, update } = require("../controllers/profileController");

router.get("/", authMiddleware, all);
router.put("/", authMiddleware, update);

module.exports = router;
