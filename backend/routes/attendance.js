const express = require("express");
const router = express.Router();
const attendanceController = require("../controllers/attendanceController");
const roleMiddleware = require("../middleware/roleMiddleware");

const { protect, isAdmin } = require("../middleware/authMiddleware");
const auth = require("../middleware/auth");


router.post("/punch-in", auth, attendanceController.punchIn);
router.post("/punch-out",auth, attendanceController.punchOut);
router.post("/late-request", auth, attendanceController.applyLateRequest);
router.get("/late-requests", auth, attendanceController.getMyLateRequests);
router.put("/late/:id", auth, roleMiddleware("admin","HR"), attendanceController.updateLateStatus);
router.get("/status", auth, attendanceController.getStatus);
router.get("/checkLogoutStatus",auth,attendanceController.checkLogoutStatus);




// ✅ Removed `auth` and kept only `protect` and `isAdmin`
router.get("/all", protect, isAdmin, attendanceController.getAll);

module.exports = router;
