const express = require('express');
const XLSX = require("xlsx");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const Lead = require('../models/Lead');
const User = require('../models/Employee');
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Notification = require("../models/Notification");
const LeadHistory = require("../models/LeadHistory");


// Ensure uploads directory exists
const uploadDir = path.join(__dirname, "../uploads/leads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = `lead_${Date.now()}${ext}`;
    cb(null, filename);
  },
});

const upload = multer({ dest: "uploads/leads" });

// ================== Routes ==================

// POST: Create a new lead manually
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { roCode, name, address, state, contact, assignedTo } = req.body;
     const employee = await User.findById(assignedTo);
    if (!employee) return res.status(404).json({ error: 'Employee not found' });

    const lead = new Lead({
      roCode,
      name,
      address,
      state,
      contact,
      assignedTo,
      source: 'manual',
    });

    await lead.save();
    const notification = await Notification.create({
      userId: employee._id,
      message: `A new lead "${name}" has been assigned to you.`,
    });

    // Emit to connected client
    const socketId = req.connectedUsers.get(employee._id.toString());
    if (socketId) {
      req.io.to(socketId).emit("new_notification", notification);
    }
    res.status(201).json(lead);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save lead' });
  }
});

// POST: Bulk create via JSON
router.post('/bulk', authMiddleware, async (req, res) => {
  try {
    const { leads, assignedTo, excelFileName } = req.body;

    const employee = await User.findOne({ email: assignedTo });
    if (!employee) return res.status(404).json({ error: 'Assigned employee not found' });

    const formattedLeads = leads.map((lead) => ({
      roCode: lead.roCode,
      name: lead.name,
      address: lead.address,
      state: lead.state,
      contact: lead.contact,
      assignedTo: employee._id,
      source: 'excel',
      excelFileName,
    }));

    const savedLeads = await Lead.insertMany(formattedLeads);

    const notification = await Notification.create({
      userId: employee._id,
      message: `${savedLeads.length} new leads have been assigned to you.`,
    });

    const socketId = req.connectedUsers.get(employee._id.toString());
    if (socketId) {
      req.io.to(socketId).emit("new_notification", notification);
    }
    res.status(201).json(savedLeads);
  } catch (err) {
    console.error('Bulk lead upload error:', err);
    res.status(500).json({ error: 'Failed to upload leads' });
  }
});

// POST: Upload Excel file
router.post(
  "/upload-excel",
  upload.single("excelFile"),
  authMiddleware,
  async (req, res) => {
    try {
      const file = req.file;
      if (!file) return res.status(400).json({ error: "No file uploaded" });

      const workbook = XLSX.readFile(file.path);
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet);

      const employee = await User.findById(req.user.id);
      if (!employee) return res.status(404).json({ error: "Employee not found" });

      const leads = jsonData
        .filter(item => item["RO Code"] && item["Name"])
        .map((item) => ({
          roCode: item["RO Code"].toString().trim(),
          name: item["Name"].toString().trim(),
          address: item["Address"] || "",
          state: item["State"] || "",
          contact: item["Contact"] || "",
          assignedTo: employee._id,
          source: "excel",
          excelFileName: file.originalname,
        }));

      if (leads.length === 0) {
        return res.status(400).json({ error: "No valid leads found in the file" });
      }

      await Lead.insertMany(leads);
      const notification = await Notification.create({
        userId: employee._id,
        message: `${leads.length} leads uploaded via Excel have been assigned to you.`,
      });

      const socketId = req.connectedUsers.get(employee._id.toString());
      if (socketId) {
        req.io.to(socketId).emit("new_notification", notification);
      }
      res.status(200).json({ message: "Leads uploaded successfully", count: leads.length });
    } catch (error) {
      console.error("Excel upload failed:", error);
      res.status(500).json({ error: "Excel upload failed" });
    }
  }
);

// GET: All leads
router.get('/', authMiddleware, async (req, res) => {
  try {
    const leads = await Lead.find().populate("assignedTo", "name email description");

    const formattedLeads = leads.map((lead) => ({
      _id: lead._id,
      roCode: lead.roCode,
      name: lead.name,
      address: lead.address,
      state: lead.state,
      contact: lead.contact,
      assignedTo: lead.assignedTo,
      description: lead.description, //  ADD THIS
     leadType: lead.leadType,
  callStatus: lead.callStatus,
  leadStage: lead.leadStage,
  leadStatus: lead.leadStatus,
  followUpDate: lead.followUpDate,
  followUpTime: lead.followUpTime,
  remarks: lead.description,

      source: lead.source,
     
      excelFileName: lead.source === 'excel' ? lead.excelFileName : null,
      createdAt: lead.createdAt,
    }));

    res.status(200).json(formattedLeads);
  } catch (error) {
    console.error("Error fetching leads:", error);
    res.status(500).json({ error: "Failed to fetch leads" });
  }
});

router.get("/my-leads", authMiddleware, async (req, res) => {
  try {
    const employeeId = req.user.id;

    const leads = await Lead.find({
      assignedTo: employeeId
    }).populate("assignedTo", "name email");

    res.json(leads);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch my leads" });
  }
});

// router.put("/update-status", authMiddleware, async (req, res) => {
//   try {
//     const { leadId, description, status } = req.body;
//     const employeeId = req.user.id;

//     if (!leadId || !description || !status) {
//       return res.status(400).json({ error: "Missing fields" });
//     }

//     const lead = await Lead.findById(leadId);

//     if (!lead) {
//       return res.status(404).json({ error: "Lead not found" });
//     }

//     if (lead.assignedTo.toString() !== employeeId) {
//       return res.status(403).json({ error: "Not authorized" });
//     }

//     // ✅ Update lead status
//     lead.status = status;
//     lead.description = description;
//     await lead.save();

//     // ✅ Save history

//     // await Lead.create({
//     //   leadId,
//     //   employeeId,
//     //   description,
//     //   status,
//     // });

//     res.json({ message: "Status updated successfully" });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to update status" });
//   }
// }); 
router.put("/update-lead", authMiddleware, async (req, res) => {
  try {
    const {
      leadId,
      leadType,
      callStatus,
      leadStage,
      leadStatus,
      followUpDate,
      followUpTime,
      remarks,
    } = req.body;

    const employeeId = req.user.id;

    // validation
    if (!leadId || !remarks) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const lead = await Lead.findById(leadId);

    if (!lead) return res.status(404).json({ error: "Lead not found" });

    // security
    if (lead.assignedTo.toString() !== employeeId) {
      return res.status(403).json({ error: "Not authorized" });
    }

    // ✅ update main lead (latest data)
    lead.leadType = leadType;
    lead.callStatus = callStatus;
    lead.leadStage = leadStage;
    lead.leadStatus = leadStatus;
    lead.followUpDate = followUpDate;
    lead.followUpTime = followUpTime;
    lead.remarks = remarks;   
    await lead.save();

    // ✅ save history
    await LeadHistory.create({
      leadId,
      employeeId,
      callStatus,
      leadStage,
      leadStatus,
      remarks,
      followUpDate,
      followUpTime,
    });

    res.json({ message: "Lead updated successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update failed" });
  }
});

router.get("/history/:leadId", authMiddleware, async (req, res) => {
  try {
    const history = await LeadHistory.find({
      leadId: req.params.leadId,
    })
      .populate("employeeId", "name email")
      .sort({ createdAt: -1 });

    res.json(history);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch history" });
  }
});

module.exports = router;
