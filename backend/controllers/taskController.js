const Task = require("../models/Task");

// Admin - Get all tasks
// Admin - Get all tasks
exports.getAllTasks = async (req, res) => {
  try {
    // 🔴 THE FIX: Humne .populate("projectName") yahan se hata diya hai taaki crash na ho
    const tasks = await Task.find().populate("assignedTo", "name email").sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error("Fetch Tasks Error:", err);
    res.status(500).json({ message: "Error getting tasks", error: err.message });
  }
};

// Admin - Create new task
// exports.createTask = async (req, res) => {
//   const { title, description, assignedTo, dueDate, status,projectName } = req.body;
//   try {
//     const task = await Task.create({
//       title,
//       projectName,
//       description,
//       assignedTo,
//       dueDate,
//       status,
//       excelFile: req.file?.path?.replace(/\\/g, "/") || null, // Save uploaded file path
//     });

//     res.status(201).json({ message: "Task created", task });
//   } catch (err) {
//     res.status(500).json({ message: "Error creating task", error: err.message });
//   }
// };

// ✅ UPDATED CREATE TASK
exports.createTask = async (req, res) => {
  const { title, description, assignedTo, dueDate, status, projectName } = req.body;
  
  try {
    const task = await Task.create({
      title,
      projectName, // Ab yahan text ki jagah ID aayegi frontend se
      description: description || "No description provided", // ✅ Fallback add kiya
      assignedTo,
      dueDate,
      status: status || "pending",
      excelFile: req.file ? req.file.path.replace(/\\/g, "/") : null, 
    });

    res.status(201).json({ message: "Task created successfully", task });
  } catch (err) {
    console.error("Task Creation Error:", err);
    res.status(500).json({ message: "Error creating task", error: err.message });
  }
};

// Employee - Get tasks assigned to them
exports.getTasksByEmployee = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user.id });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Error getting tasks", error: err.message });
  }
};

// Employee - Update task status
exports.updateTaskStatus = async (req, res) => {
  const { taskId } = req.params;
  const { status } = req.body;

  try {
    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ message: "Task not found" });

    // Optional: Check if task belongs to employee
    if (task.assignedTo.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized to update this task" });

    task.status = status;
    await task.save();

    res.json({ message: "Task updated", task });
  } catch (err) {
    res.status(500).json({ message: "Error updating task", error: err.message });
  }
};

// Admin - Get task status counts
exports.getTaskStatusCounts = async (req, res) => {
  try {
    const statuses = ["pending", "completed", "delayed"];

    const results = await Task.aggregate([
      {
        $match: {
          status: { $in: statuses },
        },
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const counts = {
      pending: 0,
      completed: 0,
      delayed: 0,
    };

    results.forEach((item) => {
      counts[item._id] = item.count;
    });

    res.status(200).json(counts);
  } catch (err) {
    console.error("Status Count Error:", err);
    res.status(500).json({ message: "Error fetching status counts", error: err.message });
  }
};

exports.getProjectWiseEmployees = async (req, res) => {
  try {
    const data = await Task.aggregate([
      {
        $lookup: {
          from: "employees",
          localField: "assignedTo",
          foreignField: "_id",
          as: "employee",
        },
      },
      {
        $lookup: {
          from: "projects",
          localField: "projectName",
          foreignField: "_id",
          as: "project",
        },
      },
      { $unwind: "$employee" },
      { $unwind: "$project" },

      {
        $group: {
          _id: "$project.name",
          employees: {
            $addToSet: "$employee.name",
          },
        },
      },
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
};