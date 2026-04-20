const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const Report = require("../models/reportModel");
const moment = require("moment");
const Attendance = require('../models/Attendance');
const User = require('../models/Employee');
const ReportCtrl = require("../controllers/ReportCtrl");
const { protect } = require("../middleware/authMiddleware");  
const roleMiddleware = require("../middleware/roleMiddleware");



router.post("/submit", auth.protect, async (req, res) => {
  const userId = req.user.id;
  const { content } = req.body;

  if (!content) return res.status(400).json({ message: "Report is required" });

  const today = moment().format("YYYY-MM-DD");

  try {
    const existingReport = await Report.findOne({ user: userId, date: today });
    if (existingReport)
      return res.status(400).json({ message: "Report already submitted" });

    const report = new Report({ user: userId, date: today, content });
    await report.save();

    res.status(200).json({ message: "Report submitted" });
  } catch (error) {
    console.error("Report Submit Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/check", auth.protect, async (req, res) => {
  const userId = req.user.id;
  const today = moment().format("YYYY-MM-DD");

  try {
    const report = await Report.findOne({ user: userId, date: today });

    if (report) {
      res.status(200).json({ hasSubmittedReport: true, report });
    } else {
      res.status(200).json({ hasSubmittedReport: false });
    }
  } catch (error) {
    console.error("Check Report Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/today", protect,roleMiddleware("admin","HR"),ReportCtrl.getTodayReports);
router.get("/user/:userId", protect, roleMiddleware("admin","HR"), ReportCtrl.getUserReports);
router.get("/search", protect, roleMiddleware("admin","HR"), ReportCtrl.searchReports);
router.get("/weekly", protect, roleMiddleware("admin","HR"), ReportCtrl.getWeeklyReports);
router.get("/monthly", protect, roleMiddleware("admin","HR"), ReportCtrl.getMonthlyReports);
router.get("/filter", protect, roleMiddleware("admin","HR"), ReportCtrl.getFilteredReports);


module.exports = router;
