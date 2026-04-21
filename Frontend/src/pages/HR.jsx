import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const HR = () => {
  const { user } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
    department: "Sales",
  });
  const smokeWhite = "bg-[#F5F5F5]";
  const metallicGold = "text-[#D4AF37]";
  const goldBg = "bg-[#D4AF37]";
  const goldBorder = "border-[#D4AF37]";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/employees/employees", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEmployees(res.data);
    } catch (err) {
      toast.error("Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      toast.error("All fields are required");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post("http://localhost:5000/api/auth/signup", form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(
        res.data.msg ||
        (form.role === "HR" ? "HR added successfully" : "Employee added successfully")
      );
      setForm({
        name: "",
        email: "",
        password: "",
        role: "employee",
        department: "Sales",
      });
      fetchEmployees();
    } catch (err) {
      toast.error(err.response?.data?.msg || "Error adding employee");
    }
  };

  const handleDelete = async (employeeId) => {
    const confirm = window.confirm("Are you sure you want to delete this employee?");
    if (!confirm) return;

    try {
      const token = localStorage.getItem("token");
      const res = await axios.delete(`http://localhost:5000/api/employees/${employeeId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success(res.data.msg || "Employee deleted");
      fetchEmployees();
    } catch (err) {
      toast.error(err.response?.data?.msg || "Error deleting employee");
    }
  };

  return (
    <div className={`min-h-screen ${smokeWhite} p-4 sm:p-8 font-sans text-[#333333]`}>
      <div className="max-w-6xl mx-auto">

        {/* HEADER SECTION */}
        <div className="mb-8 border-b border-[#D4AF37]/30 pb-4">
          <h2 className="text-3xl font-black tracking-tight text-gray-800 uppercase italic">
            Staff <span className={metallicGold}>Registry</span>
          </h2>
          <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">HR Operations & User Management</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT: ADD EMPLOYEE FORM */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h4 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#D4AF37] rounded-full"></span>
                New Member
              </h4>

              <form onSubmit={handleAdd} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Full Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/10 outline-none transition-all"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Email Address</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/10 outline-none transition-all"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Access Password</label>
                  <input
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/10 outline-none transition-all"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Department</label>
                    <select
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-3 text-sm focus:border-[#D4AF37] outline-none"
                    >
                      <option value="Sales">Sales</option>
                      <option value="IT">IT</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Role</label>

                    <select
                      name="role"
                      value={form.role}
                      onChange={handleChange}
                      className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-3 text-sm focus:border-[#D4AF37] outline-none"
                    >
                      <option value="employee">Employee</option>

                      {user?.role === "admin" && (
                        <option value="HR">HR</option>
                      )}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-[#D4AF37] font-black uppercase tracking-widest text-[10px] py-4 rounded-xl mt-4 hover:bg-gray-900 transition-all active:scale-95 shadow-lg shadow-black/10"
                >
                  Registered
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT: EMPLOYEE LIST */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                <h4 className="text-sm font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Active Staff Members
                </h4>
                <span className="bg-gray-100 text-gray-600 text-[10px] font-black px-3 py-1 rounded-full uppercase">
                  Count: {employees.filter(e => e.role === 'employee').length}
                  Count: {employees.filter(e => e.role === 'HR').length}
                </span>
              </div>

              {/* DESKTOP TABLE */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50/50 text-gray-400">
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Name & Email</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Department</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-right">Actions</th>
                    </tr>
                  </thead>
                  {/* STAFF TABLE BODY */}
                  <tbody className="divide-y divide-gray-50">
                    {employees
                      .filter((emp) => emp.role !== "admin" && emp.role !== "Admin") // ❌ Admin ko hide kiya
                      .map((emp) => (
                        <tr key={emp._id} className="hover:bg-[#FDFBF5]/50 transition-all duration-300 group">

                          {/* NAME & ROLE COLUMN */}
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              {/* Dynamic Status Dot */}
                              <div className={`w-2 h-2 rounded-full shrink-0 ${emp.role?.toLowerCase() === 'hr'
                                  ? 'bg-[#D4AF37] shadow-[0_0_8px_rgba(212,175,55,0.5)]'
                                  : 'bg-green-500'
                                }`}></div>

                              <div className="flex flex-col">
                                <div className="flex items-center gap-2">
                                  <p className="text-sm font-black text-gray-800 uppercase tracking-tight">
                                    {emp.name}
                                  </p>
                                  {/* Metallic Gold Badge for HR */}
                                  {(emp.role?.toLowerCase() === 'hr') && (
                                    <span className="bg-black text-[#D4AF37] text-[7px] font-black px-1.5 py-1.0 rounded-sm uppercase tracking-widest border border-[#D4AF37]/30">
                                      HR Official
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-gray-400 font-bold">{emp.email}</p>
                              </div>
                            </div>
                          </td>

                          {/* DEPARTMENT COLUMN */}
                          <td className="px-6 py-4">
                            <span className="px-3 py-1 rounded-lg bg-[#F8F9FA] text-gray-500 text-[9px] font-black uppercase tracking-tighter border border-gray-100 shadow-sm">
                              {emp.department}
                            </span>
                          </td>

                          {/* ACTIONS COLUMN (PREMIUM DELETE) */}
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => handleDelete(emp._id)}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-red-50 text-red-500 hover:bg-red-600 hover:text-white transition-all duration-300 shadow-sm group-hover:scale-110 active:scale-95"
                              title="Remove Member"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>

              {/* MOBILE CARD LIST */}
              {/* MOBILE CARD LIST (Responsive) */}
              <div className="md:hidden divide-y divide-gray-100 bg-white">
                {employees
                  .filter((emp) => emp.role?.toLowerCase() !== "admin") // ❌ Admin hide kiya
                  .map((emp) => (
                    <div key={emp._id} className="p-5 space-y-4 hover:bg-[#FDFBF5]/30 transition-colors">

                      {/* Top Section: Name & Department */}
                      <div className="flex justify-between items-start">
                        <div className="flex gap-3">
                          {/* Status Dot */}
                          <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${emp.role?.toLowerCase() === 'hr' ? 'bg-[#D4AF37] shadow-[0_0_5px_rgba(212,175,55,0.6)]' : 'bg-green-500'
                            }`}></div>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-black text-gray-800 uppercase tracking-tight">{emp.name}</p>
                              {emp.role?.toLowerCase() === 'hr' && (
                                <span className="bg-black text-[#D4AF37] text-[7px] font-black px-1.5 py-0.5 rounded-sm uppercase border border-[#D4AF37]/20">
                                  HR
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-gray-400 font-bold mt-0.5">{emp.email}</p>
                          </div>
                        </div>

                        <span className="px-2 py-1 rounded-md bg-gray-50 text-gray-500 text-[9px] font-black uppercase border border-gray-100 whitespace-nowrap">
                          {emp.department}
                        </span>
                      </div>

                      {/* Bottom Section: Action Button */}
                      <button
                        onClick={() => handleDelete(emp._id)}
                        className="w-full group flex items-center justify-center gap-2 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 active:scale-95 border border-red-100/50"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-3.5 w-3.5 transition-colors"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        <span>Remove Member</span>
                      </button>
                    </div>
                  ))}
              </div>

              {employees.filter(e => e.role === 'employee').length === 0 && (
                <div className="p-10 text-center">
                  <p className="text-gray-400 italic text-sm">No employees found in the system.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HR;