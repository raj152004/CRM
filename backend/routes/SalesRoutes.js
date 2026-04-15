const express = require('express');
const router = express.Router();
const authMiddleware = require("../middleware/auth");



const SalesLeadUpdate = require('../models/SalesLeadUpdate'); 
const SalesLead = require('../models/Lead'); 

router.post("/sales-updates", authMiddleware, async (req, res) => {
  try {
    const { leadId, description, status } = req.body;
    const employeeId = req.user.id;

    if (!leadId || !description || !status) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const lead = await SalesLead.findById(leadId);

    if (!lead) {
      return res.status(404).json({ error: "Lead not found" });
    }

    if (lead.assignedTo.toString() !== employeeId) {
      return res.status(403).json({ error: "Not authorized" });
    }

    const update = new SalesLeadUpdate({
      leadId,
      employeeId,
      description,
      status,
    });

    await update.save();

    res.status(201).json({ message: "Lead update saved", update });

  } catch (err) {
    res.status(500).json({ error: "Failed to save sales update" });
  }
});

module.exports = router;
