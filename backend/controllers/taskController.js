const Task = require("../models/Task");
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate("assignedTo", "name email").sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error("Fetch Tasks Error:", err);
    res.status(500).json({ message: "Error getting tasks", error: err.message });
  }
};

exports.createTask = async (req, res) => {
  const { title, description, assignedTo, dueDate, status, projectName } = req.body;
  
  try {
    const task = await Task.create({
      title,
      projectName, 
      description: description || "No description provided", 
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

exports.getTasksByEmployee = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user.id });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Error getting tasks", error: err.message });
  }
};

exports.updateTaskStatus = async (req, res) => {
  const { taskId } = req.params;
  const { status } = req.body;

  try {
    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ message: "Task not found" });

    if (task.assignedTo.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized to update this task" });

    task.status = status;
    await task.save();

    res.json({ message: "Task updated", task });
  } catch (err) {
    res.status(500).json({ message: "Error updating task", error: err.message });
  }
};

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