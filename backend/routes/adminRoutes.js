const express = require("express");
const router = express.Router();

const { addEmployee,updateLeaveStatus } = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");  // destructure properly
const roleMiddleware = require("../middleware/roleMiddleware");

// Admin-only route
router.post("/add-employee", protect, roleMiddleware("admin","HR"), addEmployee);
router.put("/leave/:id", protect, roleMiddleware("admin","HR"), updateLeaveStatus);


module.exports = router;
