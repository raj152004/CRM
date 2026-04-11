import axios from "axios";

// Base URL for your backend API
const BASE_URL = "http://localhost:5000/api/tasks";

// GET all tasks
export const getAllTasks = async () => {
  const res = await axios.get("http://localhost:5000/api/tasks");
  return res.data;
};

// POST new task
export const createTask = async (taskData) => {
  const res = await axios.post("http://localhost:5000/api/tasks", taskData);
  return res.data;
};

// PUT update task
export const updateTask = async (id, taskData) => {
  const res = await axios.put(`http://localhost:5000/api/tasks/${id}`, taskData);
  return res.data;
};

// DELETE task
export const deleteTask = async (id) => {
  const res = await axios.delete(`http://localhost:5000/api/tasks/${id}`);
  return res.data;
};
