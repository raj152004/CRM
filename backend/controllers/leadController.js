// const XLSX = require("xlsx");
// const Lead = require("../models/Lead");
// const User = require("../models/Employee");
// const Notification = require("../models/Notification");
// const LeadHistory = require("../models/LeadHistory");

// exports.createLead = async (req, res) => {
//   try {
//     const {
//       petrolPumpName,
//       name,
//       address,
//       district,
//       state,
//       contact,
//       assignedTo,
//     } = req.body;

//     const employee = await User.findById(assignedTo);
//     if (!employee) {
//       return res.status(404).json({ error: "Employee not found" });
//     }

//     const lead = new Lead({
//       petrolPumpName,
//       name,
//       address,
//       district,
//       state,
//       contact,
//       assignedTo,
//       source: "manual",
//     });

//     await lead.save();

//     res.status(201).json(lead);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: error.message });
//   }
// };

// exports.bulkCreateLeads = async (req, res) => {
//   try {
//     const { leads, assignedTo, excelFileName } = req.body;

//     const employee = await User.findOne({ email: assignedTo });

//     if (!employee) {
//       return res
//         .status(404)
//         .json({ error: "Assigned employee not found" });
//     }

//     const formattedLeads = leads.map((lead) => ({
//       petrolPumpName: lead.petrolPumpName,
//       name: lead.name,
//       address: lead.address,
//       district: lead.district,
//       state: lead.state,
//       contact: lead.contact,
//       assignedTo: employee._id,
//       source: "excel",
//       excelFileName,
//     }));

//     const savedLeads = await Lead.insertMany(formattedLeads);

//     const notification = await Notification.create({
//       userId: employee._id,
//       message: `${savedLeads.length} new leads have been assigned to you.`,
//     });

//     const socketId = req.connectedUsers.get(
//       employee._id.toString()
//     );

//     if (socketId) {
//       req.io.to(socketId).emit(
//         "new_notification",
//         notification
//       );
//     }

//     res.status(201).json(savedLeads);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to upload leads" });
//   }
// };

// exports.uploadExcel = async (req, res) => {
//   try {
//     const file = req.file;

//     if (!file) {
//       return res.status(400).json({
//         error: "No file uploaded",
//       });
//     }

//     const workbook = XLSX.readFile(file.path);
//     const sheet =
//       workbook.Sheets[workbook.SheetNames[0]];
//     const jsonData = XLSX.utils.sheet_to_json(sheet);

//     const { assignedTo } = req.body;

//     const employee = await User.findById(assignedTo);

//     if (!employee) {
//       return res.status(404).json({
//         error: "Employee not found",
//       });
//     }

//     const leads = jsonData
//       .filter(
//         (item) =>
//           item["Petrol Pump Name"] &&
//           item["Name"]
//       )
//       .map((item) => ({
//         petrolPumpName: item["Petrol Pump Name"]
//           .toString()
//           .trim(),
//         name: item["Name"].toString().trim(),
//         address: item["Address"] || "",
//         district: item["District"] || "",
//         state: item["State"] || "",
//         contact: item["Contact"] || "",
//         assignedTo: employee._id,
//         source: "excel",
//         excelFileName: file.filename,
//       }));

//     if (leads.length === 0) {
//       return res.status(400).json({
//         error: "No valid leads found in file",
//       });
//     }

//     await Lead.insertMany(leads);

//     res.status(200).json({
//       message: "Leads uploaded successfully",
//       count: leads.length,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Excel upload failed" });
//   }
// };

// exports.getAllLeads = async (req, res) => {
//   try {
//     const leads = await Lead.find().populate(
//       "assignedTo",
//       "name email description"
//     );

//     const formattedLeads = leads.map((lead) => ({
//       _id: lead._id,
//       petrolPumpName: lead.petrolPumpName,
//       name: lead.name,
//       address: lead.address,
//       district: lead.district,
//       state: lead.state,
//       contact: lead.contact,
//       assignedTo: lead.assignedTo,
//       description: lead.description,
//       leadType: lead.leadType,
//       callStatus: lead.callStatus,
//       leadStage: lead.leadStage,
//       leadStatus: lead.leadStatus,
//       followUpDate: lead.followUpDate,
//       followUpTime: lead.followUpTime,
//       remarks: lead.description,
//       source: lead.source,
//       excelFileName:
//         lead.source === "excel"
//           ? lead.excelFileName
//           : null,
//       createdAt: lead.createdAt,
//     }));

//     res.status(200).json(formattedLeads);
//   } catch (error) {
//     res.status(500).json({
//       error: "Failed to fetch leads",
//     });
//   }
// };

// exports.getMyLeads = async (req, res) => {
//   try {
//     const leads = await Lead.find({
//       assignedTo: req.user.id,
//     }).populate("assignedTo", "name email");

//     res.json(leads);
//   } catch (error) {
//     res.status(500).json({
//       error: "Failed to fetch my leads",
//     });
//   }
// };

// exports.updateLead = async (req, res) => {
//   try {
//     const {
//       leadId,
//       leadType,
//       callStatus,
//       leadStage,
//       leadStatus,
//       followUpDate,
//       followUpTime,
//       remarks,
//     } = req.body;

//     const employeeId = req.user.id;

//     if (!leadId || !remarks) {
//       return res.status(400).json({
//         error: "Missing required fields",
//       });
//     }

//     const lead = await Lead.findById(leadId);

//     if (!lead) {
//       return res.status(404).json({
//         error: "Lead not found",
//       });
//     }

//     lead.leadType = leadType;
//     lead.callStatus = callStatus;
//     lead.leadStage = leadStage;
//     lead.leadStatus = leadStatus;
//     lead.followUpDate = followUpDate;
//     lead.followUpTime = followUpTime;
//     lead.remarks = remarks;

//     await lead.save();

//     await LeadHistory.create({
//       leadId,
//       employeeId,
//       callStatus,
//       leadStage,
//       leadStatus,
//       remarks,
//       followUpDate,
//       followUpTime,
//     });

//     res.json({
//       message: "Lead updated successfully",
//     });
//   } catch (err) {
//     console.log(err);
//     res.status(500).json({
//       error: err.message,
//     });
//   }
// };

// exports.getLeadHistory = async (req, res) => {
//   try {
//     const history = await LeadHistory.find({
//       leadId: req.params.leadId,
//     })
//       .populate("employeeId", "name email")
//       .sort({ createdAt: -1 });

//     res.json(history);
//   } catch (err) {
//     res.status(500).json({
//       error: "Failed to fetch history",
//     });
//   }
// };


// exports.deleteLead = async (req, res) => {
//   try {
//     const leadId = req.params.id;

//     const lead = await Lead.findById(leadId);

//     if (!lead) {
//       return res
//         .status(404)
//         .json({ error: "Lead not found" });
//     }

//     await Lead.findByIdAndDelete(leadId);

//     res.json({
//       message: "Lead deleted successfully",
//     });
//   } catch (error) {
//     res.status(500).json({
//       error: error.message,
//     });
//   }
// };

const XLSX = require("xlsx");
const Lead = require("../models/Lead");
const User = require("../models/Employee");
const Notification = require("../models/Notification");
const LeadHistory = require("../models/LeadHistory");


// ==========================================
// CREATE SINGLE LEAD
// ==========================================
exports.createLead = async (req, res) => {
  try {
    const {
      petrolPumpName,
      name,
      address,
      district,
      state,
      contact,
      assignedTo,
    } = req.body;

    const employee = await User.findById(assignedTo);

    if (!employee) {
      return res.status(404).json({
        error: "Employee not found",
      });
    }

    const lead = await Lead.create({
      petrolPumpName,
      name,
      address,
      district,
      state,
      contact,
      assignedTo,
      source: "manual",
    });

    res.status(201).json(lead);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};


// ==========================================
// BULK CREATE LEADS
// ==========================================
exports.bulkCreateLeads = async (req, res) => {
  try {
    const { leads, assignedTo, excelFileName } = req.body;

    const employee = await User.findOne({
      email: assignedTo,
    });

    if (!employee) {
      return res.status(404).json({
        error: "Assigned employee not found",
      });
    }

    const formattedLeads = leads.map((item) => ({
      petrolPumpName: item.petrolPumpName,
      name: item.name,
      address: item.address,
      district: item.district,
      state: item.state,
      contact: item.contact,
      assignedTo: employee._id,
      source: "excel",
      excelFileName,
    }));

    const savedLeads = await Lead.insertMany(
      formattedLeads
    );

    const notification =
      await Notification.create({
        userId: employee._id,
        message: `${savedLeads.length} new leads assigned to you`,
      });

    const socketId =
      req.connectedUsers.get(
        employee._id.toString()
      );

    if (socketId) {
      req.io
        .to(socketId)
        .emit(
          "new_notification",
          notification
        );
    }

    res.status(201).json(savedLeads);
  } catch (error) {
    res.status(500).json({
      error: "Bulk upload failed",
    });
  }
};


// ==========================================
// EXCEL UPLOAD
// ==========================================
exports.uploadExcel = async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        error: "No file uploaded",
      });
    }

    const workbook = XLSX.readFile(file.path);

    const sheet =
      workbook.Sheets[
        workbook.SheetNames[0]
      ];

    const jsonData =
      XLSX.utils.sheet_to_json(sheet);

    const { assignedTo } = req.body;

    const employee = await User.findById(
      assignedTo
    );

    if (!employee) {
      return res.status(404).json({
        error: "Employee not found",
      });
    }

    const leads = jsonData
      .filter(
        (item) =>
          item["Petrol Pump Name"] &&
          item["Name"]
      )
      .map((item) => ({
        petrolPumpName:
          item["Petrol Pump Name"]
            ?.toString()
            .trim() || "",

        name:
          item["Name"]
            ?.toString()
            .trim() || "",

        address:
          item["Address"]
            ?.toString()
            .trim() || "",

        district:
          item["District"]
            ?.toString()
            .trim() || "",

        state:
          item["State"]
            ?.toString()
            .trim() || "",

        contact:
          item["Contact"]
            ?.toString()
            .trim() || "",

        assignedTo: employee._id,
        source: "excel",
        excelFileName: file.filename,
      }));

    if (leads.length === 0) {
      return res.status(400).json({
        error: "No valid leads found",
      });
    }

    await Lead.insertMany(leads);

    res.status(200).json({
      message:
        "Leads uploaded successfully",
      count: leads.length,
    });
  } catch (error) {
    res.status(500).json({
      error: "Excel upload failed",
    });
  }
};


// ==========================================
// GET ALL LEADS
// ==========================================
exports.getAllLeads = async (req, res) => {
  try {
    const leads = await Lead.find()
      .populate(
        "assignedTo",
        "name email"
      )
      .sort({ createdAt: -1 });

    res.status(200).json(leads);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch leads",
    });
  }
};


// ==========================================
// GET MY LEADS
// ==========================================
exports.getMyLeads = async (req, res) => {
  try {
    const leads = await Lead.find({
      assignedTo: req.user.id,
    })
      .populate(
        "assignedTo",
        "name email"
      )
      .sort({ createdAt: -1 });

    res.json(leads);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch leads",
    });
  }
};


// ==========================================
// UPDATE LEAD
// ==========================================
exports.updateLead = async (req, res) => {
  try {
    const {
      leadId,
      leadType,
      projectType,
      projectSubCategory,
      productType,
      productVariant,
      callStatus,
      leadStage,
      leadStatus,
      followUpDate,
      followUpTime,
      remarks,
    } = req.body;

    const employeeId =
      req.user.id;

    const lead =
      await Lead.findById(leadId);

    if (!lead) {
      return res.status(404).json({
        error: "Lead not found",
      });
    }

    // update fields
    lead.leadType = leadType;
    lead.projectType = projectType;
    lead.projectSubCategory =
      projectSubCategory;

    lead.productType =
      productType;

    lead.productVariant =
      productVariant;

    lead.callStatus =
      callStatus;

    lead.leadStage =
      leadStage;

    lead.leadStatus =
      leadStatus;

    lead.followUpDate =
      followUpDate || null;

    lead.followUpTime =
      followUpTime;

    // remarks frontend => description db
    lead.description =
      remarks;

    await lead.save();

    await LeadHistory.create({
      leadId,
      employeeId,
      leadType,
      projectType,
      projectSubCategory,
      productType,
      productVariant,
      callStatus,
      leadStage,
      leadStatus,
      remarks,
      followUpDate,
      followUpTime,
    });

    res.json({
      message:
        "Lead updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};


// ==========================================
// LEAD HISTORY
// ==========================================
exports.getLeadHistory = async (
  req,
  res
) => {
  try {
    const history =
      await LeadHistory.find({
        leadId:
          req.params.leadId,
      })
        .populate(
          "employeeId",
          "name email"
        )
        .sort({
          createdAt: -1,
        });

    res.json(history);
  } catch (error) {
    res.status(500).json({
      error:
        "Failed to fetch history",
    });
  }
};


// ==========================================
// DELETE LEAD
// ==========================================
exports.deleteLead = async (
  req,
  res
) => {
  try {
    const lead =
      await Lead.findById(
        req.params.id
      );

    if (!lead) {
      return res.status(404).json({
        error: "Lead not found",
      });
    }

    await Lead.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Lead deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};