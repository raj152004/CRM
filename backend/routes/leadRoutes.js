const express = require('express');
const router = express.Router();
const path = require("path");
const fs = require("fs");
const Lead= require('../models/Lead')
const authMiddleware = require("../middleware/auth");
const leadController = require("../controllers/leadController");
const upload = require("../middleware/multer");
router.post('/', authMiddleware, leadController.createLead);
router.post('/bulk', authMiddleware, leadController.bulkCreateLeads);
router.post(
  "/upload-excel",
  authMiddleware,
  upload.single("excelFile"),
  leadController.uploadExcel
);

router.get('/', authMiddleware, leadController.getAllLeads);

router.get("/my-leads", authMiddleware, leadController.getMyLeads);

router.put("/update-lead", authMiddleware, leadController.updateLead);

router.get("/history/:leadId", authMiddleware, leadController.getLeadHistory);
// leadRoutes.js

router.get("/order-confirmed-all",authMiddleware , async (req, res) => {
  const data = await Lead.find({
    leadStage: "Order Confirmed"
  }).sort({ createdAt: -1 });

  res.json(data);
});

router.get("/order-confirmed-my", authMiddleware, async (req, res) => {
  const data = await Lead.find({
    assignedTo: req.user.id,
    leadStage: "Order Confirmed"
  }).sort({ createdAt: -1 });

  res.json(data);
});


router.delete(
  "/:id",
  authMiddleware,
  leadController.deleteLead
);
module.exports = router;
