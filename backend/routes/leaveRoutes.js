const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");


const {
  applyLeave,
  applyHalfDay,
  
} = require("../controllers/leaveCtrl");

router.post("/", auth, applyLeave);
router.post("/halfday", auth, applyHalfDay);
// router.put("/leave/:id", auth, updateLeaveStatus);

module.exports = router;