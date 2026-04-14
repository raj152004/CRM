// import React, { useState, useEffect, useRef } from "react";
// import { toast } from "react-hot-toast";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";
// import { io } from "socket.io-client";

// const socket = io("http://localhost:5000");

// const AdminTasksPage = () => {
//   const { token, user } = useAuth();
//   const [tasks, setTasks] = useState([]);
//   const [employees, setEmployees] = useState([]);
//   const [formData, setFormData] = useState({
//     title: "",
//     assignedTo: "",
//     dueDate: "",
//     status: "pending",
//   });
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [loadingTasks, setLoadingTasks] = useState(true);
//   const [loadingSubmit, setLoadingSubmit] = useState(false);
//   const fileInputRef = useRef(null);

//   // Theme Constants
//   const smokeWhite = "bg-[#F5F5F5]";
//   const metallicGold = "text-[#D4AF37]";
//   const goldBorder = "border-[#D4AF37]";

//   const fetchTasks = async () => {
//     try {
//       setLoadingTasks(true);
//       const res = await fetch("http://localhost:5000/api/tasks", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const data = await res.json();
//       setTasks(data);
//     } catch (err) {
//       toast.error("Failed to load tasks");
//     } finally {
//       setLoadingTasks(false);
//     }
//   };

//   const fetchEmployees = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/employees/employees", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const data = await res.json();
//       setEmployees(data);
//     } catch (err) {
//       toast.error("Failed to load employees");
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       fetchEmployees();
//       fetchTasks();
//     }
//   }, [token]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const deleteTask = async (taskId) => {
//     if (!window.confirm("Are you sure you want to delete this task?")) return;
//     try {
//       const res = await axios.delete(`http://localhost:5000/api/tasks/${taskId}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (res.data.success) {
//         toast.success("Task deleted");
//         setTasks((prev) => prev.filter((t) => t._id !== taskId));
//       }
//     } catch (err) {
//       toast.error("Failed to delete task");
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoadingSubmit(true);
//     try {
//       const data = new FormData();
//       data.append("title", formData.title);
//       data.append("assignedTo", formData.assignedTo);
//       data.append("dueDate", formData.dueDate);
//       data.append("status", formData.status);
//       if (selectedFile) data.append("excelFile", selectedFile);

//       const res = await axios.post("http://localhost:5000/api/tasks/upload-with-task", data, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       toast.success("Task assigned successfully!");
//       socket.emit("send_notification", {
//         receiverId: formData.assignedTo,
//         message: `New task assigned: ${formData.title}`,
//         type: "task",
//       });

//       setFormData({ title: "", assignedTo: "", dueDate: "", status: "pending" });
//       setSelectedFile(null);
//       if (fileInputRef.current) fileInputRef.current.value = "";
//       fetchTasks();
//     } catch (err) {
//       toast.error("Failed to assign task");
//     } finally {
//       setLoadingSubmit(false);
//     }
//   };

//   return (
//     <div className={`min-h-screen ${smokeWhite} p-4 sm:p-8 font-sans`}>
//       <div className="max-w-6xl mx-auto">
        
//         {/* HEADER */}
//         <div className="mb-8 border-b border-[#D4AF37]/30 pb-4">
//           <h2 className="text-2xl font-black tracking-tight text-gray-800 uppercase italic">
//             Task <span className={metallicGold}>Authority</span>
//           </h2>
//           <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">Administrative Control Center</p>
//         </div>

//         {/* ASSIGNMENT FORM */}
//         <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-10">
//           <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
//             <span className="w-2 h-2 bg-[#D4AF37] rounded-full"></span> New Assignment
//           </h4>
          
//           <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
//             <div className="space-y-1">
//               <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Task Title</label>
//               <input
//                 type="text"
//                 name="title"
//                 placeholder="Enter description"
//                 value={formData.title}
//                 onChange={handleChange}
//                 className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/10 outline-none transition-all"
//                 required
//               />
//             </div>

//             <div className="space-y-1">
//               <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Assign Executive</label>
//               <select
//                 name="assignedTo"
//                 value={formData.assignedTo}
//                 onChange={handleChange}
//                 className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-3 text-sm focus:border-[#D4AF37] outline-none"
//                 required
//               >
//                 <option value="">Select Staff</option>
//                 {employees.filter(emp => emp.role !== "admin").map(emp => (
//                   <option key={emp._id} value={emp._id}>{emp.name}</option>
//                 ))}
//               </select>
//             </div>

//             <div className="space-y-1">
//               <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Deadline Date</label>
//               <input
//                 type="date"
//                 name="dueDate"
//                 value={formData.dueDate}
//                 onChange={handleChange}
//                 className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#D4AF37] outline-none"
//                 required
//               />
//             </div>

//             <div className="space-y-1">
//               <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Operational Status</label>
//               <select name="status" value={formData.status} onChange={handleChange} className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-3 text-sm focus:border-[#D4AF37] outline-none">
//                 <option value="pending">Pending</option>
//                 <option value="completed">Completed</option>
//                 <option value="delayed">Delayed</option>
//               </select>
//             </div>

//             <div className="space-y-1">
//               <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Excel Data (Optional)</label>
//               <input
//                 type="file"
//                 accept=".xlsx, .xls"
//                 onChange={(e) => setSelectedFile(e.target.files[0])}
//                 ref={fileInputRef}
//                 className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-2 text-[10px] file:mr-4 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-[10px] file:font-black file:bg-[#D4AF37] file:text-white"
//               />
//             </div>

//             <div className="flex items-end">
//               <button 
//                 type="submit" 
//                 disabled={loadingSubmit}
//                 className="w-full bg-black text-[#D4AF37] font-black uppercase tracking-widest text-[10px] py-4 rounded-xl hover:bg-gray-900 transition-all active:scale-95 shadow-lg shadow-black/10"
//               >
//                 {loadingSubmit ? "Processing..." : "Assignment"}
//               </button>
//             </div>
//           </form>
//         </div>

//         {/* TASK LIST SECTION */}
//         <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
//           <div className="p-6 border-b border-gray-50 flex justify-between items-center">
//             <h4 className="text-sm font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
//               <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Live Task
//             </h4>
//           </div>

//           {/* DESKTOP TABLE */}
//           <div className="hidden md:block overflow-x-auto">
//             <table className="w-full text-left">
//               <thead>
//                 <tr className="bg-gray-50/50 text-gray-400">
//                   <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Assignment</th>
//                   <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Assigned To</th>
//                   <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Due Date</th>
//                   <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-center">Data</th>
//                   <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-right">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-50">
//                 {tasks.map((task) => (
//                   <tr key={task._id} className="hover:bg-gray-50/50 transition-colors">
//                     <td className="px-6 py-4">
//                       <p className="text-sm font-bold text-gray-800 uppercase">{task.title}</p>
//                       <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase ${
//                         task.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
//                       }`}>{task.status}</span>
//                     </td>
//                     <td className="px-6 py-4 text-xs font-semibold text-gray-500">
//                       {task.assignedTo?.name || "N/A"}
//                     </td>
//                     <td className="px-6 py-4 text-xs font-medium text-gray-400 font-mono">
//                       {task.dueDate ? new Date(task.dueDate).toLocaleDateString("en-GB") : "N/A"}
//                     </td>
//                     <td className="px-6 py-4 text-center">
//                       {task.excelFile && task.excelFile !== "tasks/undefined" ? (
//                         <a href={`http://localhost:5000/uploads/${task.excelFile}`} target="_blank" rel="noreferrer" className="text-[#D4AF37] hover:underline text-[10px] font-black uppercase">Download</a>
//                       ) : "—"}
//                     </td>
//                     <td className="px-6 py-4 text-right">
//                       <button onClick={() => deleteTask(task._id)} className="text-red-500 hover:text-red-700 text-[10px] font-black uppercase tracking-widest transition-all p-2 hover:bg-red-50 rounded-lg">Delete</button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {/* MOBILE CARD LIST */}
//           <div className="md:hidden divide-y divide-gray-50">
//             {tasks.map((task) => (
//               <div key={task._id} className="p-5 space-y-4">
//                 <div className="flex justify-between items-start">
//                   <div className="max-w-[70%]">
//                     <p className="text-sm font-black text-gray-800 uppercase leading-tight">{task.title}</p>
//                     <p className="text-[10px] text-gray-400 font-bold mt-1">To: {task.assignedTo?.name || "N/A"}</p>
//                   </div>
//                   <span className={`text-[8px] font-black px-2 py-1 rounded-md uppercase ${
//                     task.status === 'completed' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
//                   }`}>{task.status}</span>
//                 </div>
//                 <div className="flex justify-between items-center text-[10px] font-mono text-gray-400">
//                   <span>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString("en-GB") : "N/A"}</span>
//                   {task.excelFile && <a href={`http://localhost:5000/uploads/${task.excelFile}`} className="text-[#D4AF37] font-black">Download File</a>}
//                 </div>
//                 <button onClick={() => deleteTask(task._id)} className="w-full bg-red-50 text-red-600 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest">Remove Task</button>
//               </div>
//             ))}
//           </div>

//           {tasks.length === 0 && <div className="p-10 text-center text-gray-400 italic text-sm">No tasks in inventory.</div>}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminTasksPage;

import React, { useState, useEffect, useRef } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { io } from "socket.io-client";
import { FaPlus, FaSpinner } from "react-icons/fa"; // FaPlus icon add kiya

const socket = io("http://localhost:5000");

const AdminTasksPage = () => {
  const { token, user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]); // ✅ NAYA STATE: Projects list ke liye
  
  const [formData, setFormData] = useState({
    projectName: "",
    title: "",
    assignedTo: "",
    dueDate: "",
    status: "pending",
  });
  
  // ✅ PROJECT MODAL STATES
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [projectFormData, setProjectFormData] = useState({
    name: "",
    title: "",
    details: ""
  });
  const [loadingProject, setLoadingProject] = useState(false);

  const [selectedFile, setSelectedFile] = useState(null);
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const fileInputRef = useRef(null);

  // Theme Constants
  const smokeWhite = "bg-[#F5F5F5]";
  const metallicGold = "text-[#D4AF37]";
  const goldBorder = "border-[#D4AF37]";

  // ✅ FETCH PROJECTS API
  const fetchProjects = async () => {
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:5000/api/projects", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProjects(res.data || []);
    } catch (err) {
      console.error("Failed to load projects");
    }
  };

 const fetchTasks = async () => {
    try {
      setLoadingTasks(true);
      const res = await fetch("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      
      // ✅ BULLETPROOF CHECK: Agar data sach mein array hai, tabhi state mein daalo
      if (Array.isArray(data)) {
        setTasks(data);
      } else {
        console.error("Backend sent an error instead of an array:", data);
        setTasks([]); // White screen se bachane ke liye khali array daal do
      }
    } catch (err) {
      toast.error("Failed to load tasks");
      setTasks([]); // Yahan bhi safety
    } finally {
      setLoadingTasks(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/employees/employees", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      toast.error("Failed to load employees");
    }
  };

  useEffect(() => {
    if (token) {
      fetchEmployees();
      fetchTasks();
      fetchProjects(); // Load projects on start
    }
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleProjectChange = (e) => {
    const { name, value } = e.target;
    setProjectFormData((prev) => ({ ...prev, [name]: value }));
  };

  const deleteTask = async (taskId) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      const res = await axios.delete(`http://localhost:5000/api/tasks/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        toast.success("Task deleted");
        setTasks((prev) => prev.filter((t) => t._id !== taskId));
      }
    } catch (err) {
      toast.error("Failed to delete task");
    }
  };

  // ✅ PROJECT SUBMIT LOGIC
  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    if (!projectFormData.name.trim()) return toast.error("Project Name is required");
    
    setLoadingProject(true);
    try {
      const res = await axios.post("http://localhost:5000/api/projects", projectFormData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("New Project Created!");
      
      // Update dropdown list
      setProjects([...projects, res.data.project]);
      
      // Auto select the new project in the dropdown
      setFormData(prev => ({ ...prev, projectName: res.data.project._id }));
      
      // Close modal & reset
      setIsProjectModalOpen(false);
      setProjectFormData({ name: "", title: "", details: "" });
    } catch (err) {
      toast.error(err.response?.data?.msg || "Failed to create project");
    } finally {
      setLoadingProject(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoadingSubmit(true);
    try {
      const data = new FormData();
      data.append("projectName", formData.projectName);
      data.append("title", formData.title);
      data.append("assignedTo", formData.assignedTo);
      data.append("dueDate", formData.dueDate);
      data.append("status", formData.status);
      if (selectedFile) data.append("excelFile", selectedFile);

      const res = await axios.post("http://localhost:5000/api/tasks", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Task assigned successfully!");
      socket.emit("send_notification", {
        receiverId: formData.assignedTo,
        message: `New task in [${formData.projectName}]: ${formData.title}`,
        type: "task",
      });

      setFormData({ projectName: "", title: "", assignedTo: "", dueDate: "", status: "pending" });
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      fetchTasks();
    } catch (err) {
      toast.error("Failed to assign task");
    } finally {
      setLoadingSubmit(false);
    }
  };

  return (
    <div className={`min-h-screen ${smokeWhite} p-4 sm:p-8 font-sans relative`}>
      
      {/* ✅ NEW PROJECT MODAL */}
      {isProjectModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[2rem] p-6 w-full max-w-md shadow-2xl border-t-4 border-[#D4AF37] animate-in zoom-in duration-300">
            <h3 className="text-xl font-black uppercase italic text-gray-800 mb-4 border-b pb-2">
              Create New <span className="text-[#D4AF37]">Project</span>
            </h3>
            <form onSubmit={handleProjectSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Project Name (Required)</label>
                <input type="text" name="name" value={projectFormData.name} onChange={handleProjectChange} required placeholder="e.g. ERP System" className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#D4AF37] outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Project Title/Tagline</label>
                <input type="text" name="title" value={projectFormData.title} onChange={handleProjectChange} placeholder="e.g. Version 2.0 Revamp" className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#D4AF37] outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Project Details</label>
                <textarea name="details" value={projectFormData.details} onChange={handleProjectChange} placeholder="Enter description or requirements..." rows="3" className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#D4AF37] outline-none resize-none"></textarea>
              </div>
              <div className="flex gap-3 mt-6">
                <button type="button" onClick={() => setIsProjectModalOpen(false)} className="flex-1 py-3 rounded-xl font-black uppercase text-[10px] bg-gray-100 text-gray-500 hover:bg-gray-200">Cancel</button>
                <button type="submit" disabled={loadingProject} className="flex-1 py-3 rounded-xl font-black uppercase text-[10px] bg-black text-[#D4AF37] shadow-lg shadow-black/20 hover:bg-gray-900 flex justify-center items-center">
                  {loadingProject ? <FaSpinner className="animate-spin" /> : "Save Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="mb-8 border-b border-[#D4AF37]/30 pb-4">
          <h2 className="text-2xl font-black tracking-tight text-gray-800 uppercase italic">
            Task <span className={metallicGold}>Authority</span>
          </h2>
          <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">Administrative Control Center</p>
        </div>

        {/* ASSIGNMENT FORM */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-10">
          <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
            <span className="w-2 h-2 bg-[#D4AF37] rounded-full"></span> New Assignment
          </h4>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            
            {/* ✅ UPDATED: DROPDOWN + BUTTON */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Select Project</label>
              <div className="flex gap-2">
                <select
                  name="projectName"
                  value={formData.projectName}
                  onChange={handleChange}
                  className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-3 text-sm focus:border-[#D4AF37] outline-none transition-all cursor-pointer"
                  required
                >
                  <option value="" disabled>Choose a Project</option>
                  {projects.map(proj => (
                    <option key={proj._id} value={proj._id}>{proj.name}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setIsProjectModalOpen(true)}
                  className="bg-black text-[#D4AF37] w-12 rounded-xl flex items-center justify-center hover:bg-gray-800 transition-all shadow-md active:scale-95"
                  title="Create New Project"
                >
                  <FaPlus />
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Task Title</label>
              <input type="text" name="title" placeholder="Enter description" value={formData.title} onChange={handleChange} className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/10 outline-none transition-all" required />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Assign Executive</label>
              <select name="assignedTo" value={formData.assignedTo} onChange={handleChange} className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-3 text-sm focus:border-[#D4AF37] outline-none" required>
                <option value="">Select Staff</option>
                {employees.filter(emp => emp.role !== "admin").map(emp => (
                  <option key={emp._id} value={emp._id}>{emp.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Deadline Date</label>
              <input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#D4AF37] outline-none" required />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Operational Status</label>
              <select name="status" value={formData.status} onChange={handleChange} className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-3 text-sm focus:border-[#D4AF37] outline-none">
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="delayed">Delayed</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Excel Data (Optional)</label>
              <input type="file" accept=".xlsx, .xls" onChange={(e) => setSelectedFile(e.target.files[0])} ref={fileInputRef} className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-2 text-[10px] file:mr-4 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-[10px] file:font-black file:bg-[#D4AF37] file:text-white cursor-pointer" />
            </div>

            <div className="flex items-end md:col-span-2 lg:col-span-3">
              <button type="submit" disabled={loadingSubmit} className="w-full lg:w-auto px-10 bg-black text-[#D4AF37] font-black uppercase tracking-widest text-[10px] py-4 rounded-xl hover:bg-gray-900 transition-all active:scale-95 shadow-lg shadow-black/10 flex justify-center items-center">
                {loadingSubmit ? <FaSpinner className="animate-spin mr-2" /> : ""} {loadingSubmit ? "Processing..." : "SEND"}
              </button>
            </div>
          </form>
        </div>

        {/* TASK LIST SECTION */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center">
            <h4 className="text-sm font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Live Task
            </h4>
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 text-gray-400">
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Project</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Task</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Assigned To</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Due Date</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-center">Data</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {tasks.map((task) => (
                  <tr key={task._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] text-[10px] font-black uppercase">
                        {task.projectName || "General"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-gray-800 uppercase">{task.title}</p>
                      <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase ${task.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>{task.status}</span>
                    </td>
                    <td className="px-6 py-4 text-xs font-semibold text-gray-500">{task.assignedTo?.name || "N/A"}</td>
                    <td className="px-6 py-4 text-xs font-medium text-gray-400 font-mono">{task.dueDate ? new Date(task.dueDate).toLocaleDateString("en-GB") : "N/A"}</td>
                    <td className="px-6 py-4 text-center">
                      {task.excelFile && task.excelFile !== "tasks/undefined" ? <a href={`http://localhost:5000/uploads/${task.excelFile}`} target="_blank" rel="noreferrer" className="text-[#D4AF37] hover:underline text-[10px] font-black uppercase">Download</a> : "—"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => deleteTask(task._id)} className="text-red-500 hover:text-red-700 text-[10px] font-black uppercase tracking-widest transition-all p-2 hover:bg-red-50 rounded-lg">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-gray-50">
            {tasks.map((task) => (
              <div key={task._id} className="p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="max-w-[70%]">
                    <p className="text-[9px] font-black text-[#D4AF37] uppercase mb-1">{task.projectName || "General Project"}</p>
                    <p className="text-sm font-black text-gray-800 uppercase leading-tight">{task.title}</p>
                    <p className="text-[10px] text-gray-400 font-bold mt-1">To: {task.assignedTo?.name || "N/A"}</p>
                  </div>
                  <span className={`text-[8px] font-black px-2 py-1 rounded-md uppercase ${task.status === 'completed' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>{task.status}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono text-gray-400">
                  <span>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString("en-GB") : "N/A"}</span>
                  {task.excelFile && <a href={`http://localhost:5000/uploads/${task.excelFile}`} className="text-[#D4AF37] font-black">Download File</a>}
                </div>
                <button onClick={() => deleteTask(task._id)} className="w-full bg-red-50 text-red-600 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest">Remove Task</button>
              </div>
            ))}
          </div>
          {tasks.length === 0 && <div className="p-10 text-center text-gray-400 italic text-sm">No tasks in inventory.</div>}
        </div>
      </div>
    </div>
  );
};

export default AdminTasksPage;