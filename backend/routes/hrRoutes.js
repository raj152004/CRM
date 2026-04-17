const express = require("express");
const router = express.Router();
const hrController = require("../controllers/hrController");
const { protect } = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Routes
router.get("/requests", protect, roleMiddleware("admin","HR"), hrController.getAllRequests);

// Yahan galti ho sakti hai, check karo function names:
router.put("/leave/:id", protect, roleMiddleware("admin","HR"), hrController.updateLeaveStatus);
router.put("/late/:id", protect, roleMiddleware("admin","HR"), hrController.updateLateStatus);

router.get("/All/Tickets", protect, roleMiddleware("admin","HR"), hrController.getAllTickets);
router.put("/employees/:empId/tickets/:ticketId", protect, roleMiddleware("admin","HR"), hrController.updateTicketStatus);

router.post("/create-notice",protect,roleMiddleware("admin","HR"),hrController.createNotice);

module.exports = router;
