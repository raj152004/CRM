import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const smokeWhite = "bg-[#F5F5F5]";
  const metallicGold = "text-[#D4AF37]";
  const goldBg = "bg-[#D4AF37]";
  const goldBorder = "border-[#D4AF37]";

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/tasks/my-tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = Array.isArray(res.data) ? res.data : res.data.tasks || [];
      setTasks(data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
      toast.error("Failed to sync live tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const updateStatus = async (taskId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/tasks/${taskId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? { ...t, status: newStatus } : t))
      );
      toast.success(`Task status updated to ${newStatus}`);
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  if (loading) {
    return <div className={`min-h-screen ${smokeWhite} flex items-center justify-center font-bold ${metallicGold}`}>Syncing Live Records...</div>;
  }

  return (
    <div className={`p-4 sm:p-6 ${smokeWhite} min-h-screen font-sans pb-20`}>
      {/* Header Section */}
      <div className="mb-8 border-b border-[#D4AF37]/30 pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-gray-800 uppercase italic">
            Assignment <span className={metallicGold}>Registry</span>
          </h2>
          <p className="text-[8px] sm:text-[10px] font-black text-[#B8860B] uppercase tracking-[0.2em] sm:tracking-[0.4em]">Live Database Active</p>
        </div>
        <button onClick={fetchTasks} className={`text-[9px] font-bold ${metallicGold} border ${goldBorder} px-3 py-1.5 rounded-full uppercase hover:bg-[#D4AF37] hover:text-black transition-all active:scale-95`}>
          Refresh
        </button>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* --- MOBILE VIEW: Cards (Visible only on small screens) --- */}
        <div className="block sm:hidden space-y-4">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <div key={task._id} className="bg-white p-4 rounded-xl border-l-4 border-[#D4AF37] shadow-sm space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-black text-gray-800 uppercase leading-tight">{task.title}</p>
                    <p className="text-[9px] text-gray-400 font-mono mt-1">UID: {task._id?.slice(-8).toUpperCase()}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase border ${
                    task.status === "completed" ? "bg-green-50 text-green-600 border-green-200" :
                    task.status === "delayed" ? "bg-red-50 text-red-600 border-red-200" :
                    "bg-blue-50 text-blue-600 border-blue-200"
                  }`}>
                    {task.status}
                  </span>
                </div>
                
                <div className="flex items-center justify-between border-t border-gray-50 pt-2">
                  <p className="text-[10px] text-gray-500 font-bold uppercase">Deadline: {task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-GB') : "N/A"}</p>
                </div>

                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => updateStatus(task._id, "completed")}
                    disabled={task.status === "completed"}
                    className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase transition-all shadow-sm ${
                      task.status === "completed" 
                      ? "bg-gray-100 text-gray-300 cursor-not-allowed" 
                      : "bg-black text-[#D4AF37] active:scale-95"
                    }`}
                  >
                    Complete
                  </button>
                  <button
                    onClick={() => updateStatus(task._id, "delayed")}
                    disabled={task.status === "delayed"}
                    className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase border transition-all ${
                      task.status === "delayed"
                      ? "bg-gray-100 text-gray-300 border-transparent cursor-not-allowed"
                      : "border-red-600 text-red-600 active:scale-95"
                    }`}
                  >
                    Delay
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-400 italic text-xs py-10">No live tasks assigned.</p>
          )}
        </div>

        {/* --- DESKTOP VIEW: Table (Hidden on small screens) --- */}
        <div className="hidden sm:block bg-white rounded-2xl shadow-sm border border-[#D4AF37]/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black text-white">
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest">Title</th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest">Deadline</th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest">Status</th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-center">Executive Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {tasks.length > 0 ? (
                  tasks.map((task) => (
                    <tr key={task._id} className="hover:bg-[#FDFBF5] transition-colors group">
                      <td className="p-4">
                        <p className="text-sm font-bold text-gray-800 uppercase">{task.title}</p>
                        <p className="text-[9px] text-gray-400 font-mono">UID: {task._id?.slice(-8).toUpperCase()}</p>
                      </td>
                      <td className="p-4 text-xs font-semibold text-gray-600">
                        {task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-GB') : "N/A"}
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border ${
                          task.status === "completed" ? "bg-green-50 text-green-600 border-green-200" :
                          task.status === "delayed" ? "bg-red-50 text-red-600 border-red-200" :
                          "bg-blue-50 text-blue-600 border-blue-200"
                        }`}>
                          {task.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => updateStatus(task._id, "completed")}
                            disabled={task.status === "completed"}
                            className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${
                              task.status === "completed" 
                              ? "bg-gray-100 text-gray-300 cursor-not-allowed" 
                              : `bg-black text-[#D4AF37] hover:${goldBg} hover:text-white shadow-md active:scale-95`
                            }`}
                          >
                            Mark Complete
                          </button>
                          <button
                            onClick={() => updateStatus(task._id, "delayed")}
                            disabled={task.status === "delayed"}
                            className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase border transition-all ${
                              task.status === "delayed"
                              ? "bg-gray-100 text-gray-300 border-transparent cursor-not-allowed"
                              : "border-red-600 text-red-600 hover:bg-red-600 hover:text-white active:scale-95"
                            }`}
                          >
                            Mark Delayed
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="p-10 text-center text-gray-400 italic text-sm">
                      No live tasks assigned.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TasksPage;