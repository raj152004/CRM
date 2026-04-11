// import React, { useState, useEffect } from "react";
// import { toast } from "react-hot-toast";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";
// import { useRef } from "react";
// // import * as XLSX from "xlsx";

// const AdminTasksPage = () => {
//   const { token } = useAuth();
//   const [tasks, setTasks] = useState([]);
//   const [employees, setEmployees] = useState([]);
//   const [formData, setFormData] = useState({
//     title: "",
//     assignedTo: "",
//     dueDate: "",
//     status: "pending",
//   });
//   const [selectedFile, setSelectedFile] = useState(null);
//   const { user } = useAuth();
//   const fileInputRef = useRef(null);

//   const [loadingTasks, setLoadingTasks] = useState(true);
//   const [loadingSubmit, setLoadingSubmit] = useState(false);

//   // ✅ Move fetchTasks outside to call it manually too
//   const fetchTasks = async () => {
//     try {
//       setLoadingTasks(true);
//       const res = await fetch("http://localhost:5000/api/tasks", {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       });
//       const data = await res.json();
//       setTasks(data);
//     } catch (err) {
//       console.error("Error fetching tasks", err);
//       toast.error("Failed to load tasks");
//     } finally {
//       setLoadingTasks(false);
//     }
//   };

//   // Fetch employees on mount
//   useEffect(() => {
//     const fetchEmployees = async () => {
//       try {
//         const res = await fetch(
//           "http://localhost:5000/api/employees/employees",
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("token")}`,
//             },
//           }
//         );
//         const data = await res.json();
//         setEmployees(data);
//       } catch (err) {
//         console.error("Error fetching employees", err);
//         toast.error("Failed to load employees");
//       }
//     };

//     fetchEmployees();
//     fetchTasks(); // Load tasks as well
//   }, []);

//   // Handle input
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const deleteTask = async (taskId) => {
//     if (!window.confirm("Are you sure you want to delete this task?")) return;

//     try {
//       const res = await axios.delete(
//         `http://localhost:5000/api/tasks/${taskId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//           },
//         }
//       );

//       if (res.data.success) {
//         toast.success("Task deleted successfully");
//         setTasks((prevTasks) =>
//           prevTasks.filter((task) => task._id !== taskId)
//         );
//       }
//     } catch (err) {
//       console.error("Delete error:", err);
//       toast.error("Failed to delete task");
//     }
//   };

//   // ✅ Handle submit properly
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoadingSubmit(true);

//     try {
//       const data = new FormData();
//       data.append("title", formData.title);
//       data.append("assignedTo", formData.assignedTo);
//       data.append("dueDate", formData.dueDate);
//       data.append("status", formData.status);

//       if (selectedFile) {
//         data.append("excelFile", selectedFile); // ✅ use selectedFile here
//       }

//       const res = await axios.post(
//         "http://localhost:5000/api/tasks/upload-with-task",
//         data,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       toast.success("Task assigned successfully!");
//       setFormData({
//         title: "",
//         assignedTo: "",
//         dueDate: "",
//         status: "pending",
//       });
//       setSelectedFile(null);
//       if (fileInputRef.current) {
//         fileInputRef.current.value = "";
//       }
//       fetchTasks();
//     } catch (err) {
//       console.error("Submit error:", err);
//       toast.error("Failed to assign task");
//     } finally {
//       setLoadingSubmit(false);
//     }
//   };

//   const handleUpload = async (e) => {
//     const selectedFile = e.target.files[0];
//     setFile(selectedFile);

//     const formData = new FormData();
//     formData.append("file", selectedFile);

//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/excel/upload",
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//             Authorization: `Bearer ${token}`, //use token from context
//           },
//         }
//       );

//       toast.success("Excel file uploaded successfully!");
//       console.log("Upload response:", res.data);
//     } catch (err) {
//       toast.error("Upload failed");
//       console.error("Upload error:", err);
//     }
//   };

//   const handleStatusUpdate = async (taskId, newStatus) => {
//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/tasks/${taskId}/status`,
//         {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${user.token}`,
//           },
//           body: JSON.stringify({ status: newStatus }),
//         }
//       );

//       if (!res.ok) {
//         throw new Error("Failed to update status");
//       }

//       const updatedTask = await res.json();

//       // Update the task in state
//       setTasks((prevTasks) =>
//         prevTasks.map((task) =>
//           task._id === taskId ? { ...task, status: updatedTask.status } : task
//         )
//       );
//     } catch (err) {
//       console.error("Status update error:", err);
//       toast.error("Could not update task status.");
//     }
//   };

//   return (
//     <div className="admin-tasks-page">
//       <h2>Assign Task to Employee</h2>

//       <form onSubmit={handleSubmit} className="task-form">
//         <input
//           type="text"
//           name="title"
//           placeholder="Task Title"
//           value={formData.title}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="file"
//           accept=".xlsx, .xls"
//           onChange={(e) => setSelectedFile(e.target.files[0])}
//           ref={fileInputRef}
//         />

//         <select
//           name="assignedTo"
//           value={formData.assignedTo}
//           onChange={handleChange}
//           required
//         >
//           <option value="">Select Employee</option>
//           {employees.map((emp) => (
//             <option key={emp._id} value={emp._id}>
//               {emp.name}
//             </option>
//           ))}
//         </select>

//         <input
//           type="date"
//           name="dueDate"
//           value={formData.dueDate}
//           onChange={handleChange}
//           required
//         />

//         <select name="status" value={formData.status} onChange={handleChange}>
//           <option value="pending">Pending</option>
//           <option value="completed">Completed</option>
//           <option value="delayed">Delayed</option>
//         </select>

//         <button type="submit" disabled={loadingSubmit}>
//           {loadingSubmit ? "Assigning..." : "Assign Task"}
//         </button>
//       </form>

//       <h3>All Tasks</h3>

//       {loadingTasks ? (
//         <p>Loading tasks...</p>
//       ) : (
//         <div className="task-table-container">
//           <table className="task-table">
//             <thead>
//               <tr>
//                 <th>Title</th>
//                 <th>Assigned To</th>
//                 <th>Due Date</th>
//                 <th>Status</th>
//                 <th>Excel File</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {tasks.map((task) => (
//                 <tr key={task._id}>
//                   <td>{task.title}</td>
//                   <td>{task.assignedTo?.name || "Unknown"}</td>
//                   <td>
//                     {task.dueDate
//                       ? new Date(task.dueDate).toLocaleDateString("en-GB")
//                       : "N/A"}
//                   </td>
//                   <td>{task.status}</td>
//                   <td>
//                     {task.excelFile && task.excelFile !== "tasks/undefined" ? (
//                       <div className="task-buttons">
//                         <button className="task-button primary">
//                           <a
//                         href={`http://localhost:5000/uploads/${task.excelFile}`}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                       >
//                         Download
//                       </a>
//                         </button>
//                         </div>
//                     ): (
//                       "NA"
//                     )}
//                   </td>
//                   <td>
//                     <div className="task-buttons">
//                       <button
//                         className="task-button danger"
//                         onClick={() => deleteTask(task._id)}
//                       >
//                         Delete
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminTasksPage;
import React, { useState, useEffect, useRef } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const AdminTasksPage = () => {
  const { token, user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    assignedTo: "",
    dueDate: "",
    status: "pending",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const [loadingTasks, setLoadingTasks] = useState(true);
  const [loadingSubmit, setLoadingSubmit] = useState(false);

  // Theme Constants
  const smokeWhite = "bg-[#F5F5F5]";
  const metallicGoldText = "text-[#D4AF37]";
  const goldBg = "bg-[#D4AF37]";
  const goldBorder = "border-[#D4AF37]";

  const fetchTasks = async () => {
    try {
      setLoadingTasks(true);
      const res = await fetch("http://localhost:5000/api/tasks", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Error fetching tasks", err);
      toast.error("Failed to load tasks");
    } finally {
      setLoadingTasks(false);
    }
  };

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/employees/employees", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        const data = await res.json();
        setEmployees(data);
      } catch (err) {
        console.error("Error fetching employees", err);
        toast.error("Failed to load employees");
      }
    };

    fetchEmployees();
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const deleteTask = async (taskId) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      const res = await axios.delete(`http://localhost:5000/api/tasks/${taskId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (res.data.success) {
        toast.success("Task deleted successfully");
        setTasks((prevTasks) => prevTasks.filter((task) => task._id !== taskId));
      }
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("Failed to delete task");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoadingSubmit(true);
    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("assignedTo", formData.assignedTo);
      data.append("dueDate", formData.dueDate);
      data.append("status", formData.status);
      if (selectedFile) {
        data.append("excelFile", selectedFile);
      }

      await axios.post("http://localhost:5000/api/tasks/upload-with-task", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Task assigned successfully!");
      setFormData({ title: "", assignedTo: "", dueDate: "", status: "pending" });
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      fetchTasks();
    } catch (err) {
      console.error("Submit error:", err);
      toast.error("Failed to assign task");
    } finally {
      setLoadingSubmit(false);
    }
  };

  return (
    <div className={`min-h-screen ${smokeWhite} p-4 md:p-8 font-sans`}>
      <div className="max-w-6xl mx-auto">
        <h2 className={`text-3xl font-bold ${metallicGoldText} mb-8 border-b-2 ${goldBorder} pb-2 uppercase tracking-wide`}>
          Assign Task to Employee
        </h2>

        {/* Form Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-10 border-t-4 ${goldBorder}">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex flex-col">
              <label className="text-sm font-bold text-gray-600 mb-1">Task Title</label>
              <input
                type="text"
                name="title"
                placeholder="Ex: Lead Follow-up"
                value={formData.title}
                onChange={handleChange}
                required
                className="p-3 border rounded-lg focus:ring-2 focus:ring-[#D4AF37] outline-none"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-bold text-gray-600 mb-1">Assign To</label>
              <select
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
                required
                className="p-3 border rounded-lg focus:ring-2 focus:ring-[#D4AF37] outline-none"
              >
                <option value="">Select Employee</option>
                {employees.map((emp) => (
                  <option key={emp._id} value={emp._id}>{emp.name}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-bold text-gray-600 mb-1">Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                required
                className="p-3 border rounded-lg focus:ring-2 focus:ring-[#D4AF37] outline-none"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-bold text-gray-600 mb-1">Task Status</label>
              <select 
                name="status" 
                value={formData.status} 
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-[#D4AF37] outline-none"
              >
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="delayed">Delayed</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-bold text-gray-600 mb-1">Attach Excel (Optional)</label>
              <input
                type="file"
                accept=".xlsx, .xls"
                onChange={(e) => setSelectedFile(e.target.files[0])}
                ref={fileInputRef}
                className="p-2 border rounded-lg file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-sm file:bg-[#F5F5F5] file:text-[#D4AF37]"
              />
            </div>

            <div className="flex items-end">
              <button 
                type="submit" 
                disabled={loadingSubmit}
                className={`w-full ${goldBg} hover:bg-[#AA8C2C] text-white font-bold py-3 rounded-lg transition-all shadow-md active:scale-95 disabled:bg-gray-400`}
              >
                {loadingSubmit ? "Assigning..." : "Assign Task"}
              </button>
            </div>
          </form>
        </div>

        {/* Tasks Table */}
        <h3 className={`text-2xl font-bold ${metallicGoldText} mb-6 flex items-center`}>
          <span className={`w-2 h-8 ${goldBg} mr-3 rounded-full`}></span>
          All Tasks
        </h3>

        {loadingTasks ? (
          <div className="text-center p-10 font-bold ${metallicGoldText}">Loading tasks...</div>
        ) : (
          <div className="overflow-x-auto rounded-xl shadow-xl border ${goldBorder}">
            <table className="w-full text-left bg-white border-collapse">
              <thead>
                <tr className={`${goldBg} text-white`}>
                  <th className="p-4 uppercase text-xs tracking-wider">Title</th>
                  <th className="p-4 uppercase text-xs tracking-wider">Assigned To</th>
                  <th className="p-4 uppercase text-xs tracking-wider">Due Date</th>
                  <th className="p-4 uppercase text-xs tracking-wider">Status</th>
                  <th className="p-4 uppercase text-xs tracking-wider">Excel</th>
                  <th className="p-4 uppercase text-xs tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {tasks.map((task) => (
                  <tr key={task._id} className="hover:bg-[#FDFBF5] transition-colors">
                    <td className="p-4 font-semibold text-gray-800">{task.title}</td>
                    <td className="p-4 text-gray-600">{task.assignedTo?.name || "Unknown"}</td>
                    <td className="p-4 text-gray-600 font-mono text-sm">
                      {task.dueDate ? new Date(task.dueDate).toLocaleDateString("en-GB") : "N/A"}
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${
                        task.status === 'completed' ? 'bg-green-100 text-green-700 border-green-200' : 
                        task.status === 'delayed' ? 'bg-red-100 text-red-700 border-red-200' : 
                        'bg-blue-100 text-blue-700 border-blue-200'
                      }`}>
                        {task.status}
                      </span>
                    </td>
                    <td className="p-4">
                      {task.excelFile && task.excelFile !== "tasks/undefined" ? (
                        <a
                          href={`http://localhost:5000/uploads/${task.excelFile}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`text-xs font-bold ${metallicGoldText} border-b border-[#D4AF37] hover:opacity-70`}
                        >
                          Download
                        </a>
                      ) : (
                        <span className="text-gray-400 text-xs italic">NA</span>
                      )}
                    </td>
                    <td className="p-4">
                      <button
                        className="text-red-500 hover:text-red-700 font-bold text-xs uppercase"
                        onClick={() => deleteTask(task._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminTasksPage;