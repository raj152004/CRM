import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const HR = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
    department: "Sales", // Default set to Sales
  });

  // Theme Constants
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

      toast.success(res.data.msg || "Employee added");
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
                      <option value="Marketing">Marketing</option>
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
                  <tbody className="divide-y divide-gray-50">
                    {employees.filter(emp => emp.role === "employee").map((emp) => (
                      <tr key={emp._id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-gray-800">{emp.name}</p>
                          <p className="text-[11px] text-gray-400">{emp.email}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-[9px] font-black uppercase border border-gray-200">
                            {emp.department}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleDelete(emp._id)}
                            className="text-red-500 hover:text-red-700 text-[10px] font-black uppercase tracking-widest transition-all p-2 hover:bg-red-50 rounded-lg"
                          >
                            DELETE
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* MOBILE CARD LIST */}
              <div className="md:hidden divide-y divide-gray-100">
                {employees.filter(emp => emp.role === "employee").map((emp) => (
                  <div key={emp._id} className="p-5 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-bold text-gray-800 uppercase">{emp.name}</p>
                        <p className="text-[11px] text-gray-400">{emp.email}</p>
                      </div>
                      <span className="px-2 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] text-[9px] font-black uppercase border border-[#D4AF37]/20">
                        {emp.department}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDelete(emp._id)}
                      className="w-full bg-red-50 text-red-600 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest active:scale-95 transition-all"
                    >
                      Delete Employee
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