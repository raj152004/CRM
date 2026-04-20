const express = require("express");
const router = express.Router();

const { addEmployee,
  updateLeaveStatus,
  getAdminRequests,
  updateAdminLateStatus } = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");  
const roleMiddleware = require("../middleware/roleMiddleware");


router.post("/add-employee", protect, roleMiddleware("admin","HR"), addEmployee);
router.put("/leave/:id", protect, roleMiddleware("admin","HR"), updateLeaveStatus);
router.get("/requests", protect,roleMiddleware("admin","HR"), getAdminRequests);
router.put("/late/:id", protect,roleMiddleware("admin","HR"),updateAdminLateStatus );

module.exports = router;
