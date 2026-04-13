const express = require("express");
const router = express.Router();
const hrController = require("../controllers/hrController");

const { protect } = require("../middleware/authMiddleware");  // destructure properly
const roleMiddleware = require("../middleware/roleMiddleware");


// ✅ Only HR can access
router.get("/requests", protect, roleMiddleware("HR"), hrController.getAllRequests);

// ✅ Leave / Half Day approve-reject
router.put("/leave/:id", protect, roleMiddleware("HR"), hrController.updateLeaveStatus);

// ✅ Late request approve-reject
router.put("/late/:id", protect, roleMiddleware("HR"), hrController.updateLateStatus);
router.get("/All/Tickets", protect, roleMiddleware("HR"), hrController.getAllTickets);

router.put("/employees/:empId/tickets/:ticketId", protect, roleMiddleware("HR"), hrController.updateTicketStatus);



module.exports = router;