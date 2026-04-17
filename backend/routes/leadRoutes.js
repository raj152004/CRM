const express = require('express');
const router = express.Router();
const path = require("path");
const fs = require("fs");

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

module.exports = router;
