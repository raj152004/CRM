const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const taskController = require("../controllers/taskController");
const { protect, isAdmin } = require("../middleware/authMiddleware");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const upload = require("../middleware/multer");

console.log("✅ Task routes loaded");

// Admin: Get all tasks
router.get("/", protect, isAdmin, taskController.getAllTasks);

// Admin: Create a new task
// Dhyan de: Yahan upload.single("excelFile") lagana zaroori hai taaki FormData read ho sake
router.post("/", protect, isAdmin, upload.single("excelFile"), taskController.createTask);

// Employee: Get tasks assigned to them
router.get("/my", protect, taskController.getTasksByEmployee);

// Employee: Update task status
router.put("/:taskId/status", protect, taskController.updateTaskStatus);
router.get("/project-employees", protect, taskController.getProjectWiseEmployees);



// routes/taskRoutes.js
router.get('/count', async (req, res) => {
  try {
    const count = await Task.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

router.get('/recent', async (req, res) => {
  try {
    const recentTasks = await Task.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('assignedTo', 'name'); // optional, if you store references
    res.json(recentTasks);
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: "Server error" });
  }
});

router.get("/employee/:employeeId", protect, async (req, res) => {
  try {
    // Ensure employee can only access their own tasks
    if (req.user.role !== "employee" || req.user.id !== req.params.employeeId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const tasks = await Task.find({ assignedTo: req.params.employeeId });
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks for employee" });
  }
});

// Employees Task Routes

router.get("/my/status-summary", protect, async (req, res) => {
  try {
    const userId = req.user.id;

    const counts = await Task.aggregate([
      {
        $match: {
          assignedTo: new mongoose.Types.ObjectId(userId),
        },
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    // Transform aggregation result into desired format
    const summary = {
      pending: 0,
      completed: 0,
      delayed: 0,
    };

    counts.forEach((item) => {
      if (item._id && summary.hasOwnProperty(item._id)) {
        summary[item._id] = item.count;
      }
    });

    console.log("✅ Status Summary:", summary);

    res.json(summary);
  } catch (err) {
    console.error("❌ Error in status summary:", err);
    res.status(500).json({ message: "Server Error", error: err.message });
  }
});

// Excel File
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/tasks/");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = `task_${Date.now()}${ext}`;
    cb(null, filename);
  },
});



router.post(
  "/upload-with-task",
  protect,
  isAdmin,
  upload.single("excelFile"),
  async (req, res) => {
    try {
      const { title, description, assignedTo, dueDate } = req.body;

      const newTask = new Task({
        title,
        description,
        assignedTo,
        dueDate,
        excelFile: `tasks/${req.file?.filename}` || null, // save file path
      });

      await newTask.save();

      res.status(201).json({ message: "Task created with file", task: newTask });
    } catch (err) {
      console.error("Task upload failed:", err);
      res.status(500).json({ error: "Server Error", details: err.message });
    }
  }
);


module.exports = router;
