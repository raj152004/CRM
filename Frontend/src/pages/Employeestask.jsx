import React, { useEffect, useState } from "react";
// import { getAllTasks, updateTask } from "../services/models/taskModel";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";

const Employeestask = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const data = await getAllTasks();
      const filtered = data.filter((task) => task.assignedTo === user.email);
      setTasks(filtered);
    } catch (err) {
      toast.error("Failed to fetch tasks");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateTask(id, { status });
      toast.success("Status updated");
      fetchTasks();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Your Tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks assigned yet.</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task._id}
              className="bg-gray-100 p-3 rounded shadow flex justify-between items-center"
            >
              <div>
                <p className="font-bold">{task.title}</p>
                <p>{task.description}</p>
                <p>Status: <strong>{task.status}</strong></p>
              </div>
              <div className="space-x-2">
                <button
                  className="bg-green-600 text-white px-2 py-1 rounded"
                  onClick={() => handleStatusChange(task._id, "completed")}
                >
                  Mark Completed
                </button>
                <button
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                  onClick={() => handleStatusChange(task._id, "delayed")}
                >
                  Mark Delayed
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Employeestask;
