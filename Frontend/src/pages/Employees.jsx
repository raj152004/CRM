
import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    role: "employee",
  });
  const user = JSON.parse(localStorage.getItem("user"));

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "http://localhost:5000/api/employees/employees",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load employees");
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

      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(res.data.msg || "Employee added");
      setForm({
        name: "",
        email: "",
        password: "",
        department: "HR",
        role: "employee",
      });
      console.log("Submitted Form Data:", form);
      fetchEmployees();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "Error adding employee");
    }
  };

  const handleDelete = async (employeeId) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this employee?"
    );
    if (!confirm) return;

    try {
      const token = localStorage.getItem("token");

      const res = await axios.delete(
        `http://localhost:5000/api/employees/${employeeId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(res.data.msg || "Employee deleted");
      fetchEmployees(); // Refresh list
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "Error deleting employee");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] py-10 px-4 sm:px-6 lg:px-8 font-sans text-[#333333] transition-all duration-500">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-black text-[#333333] tracking-tight">
            Team <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] to-[#D4AF37]">Directory</span>
          </h2>
          <p className="text-gray-400 text-[11px] font-bold uppercase tracking-[0.2em] mt-2">
            Resource Management Portal
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: ADD EMPLOYEE FORM */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-8 relative overflow-hidden group h-fit sticky top-24">
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B]"></div>
              
              <h4 className="text-xl font-bold text-[#333333] mb-6 flex items-center gap-3">
                Add Asset
                <span className="h-[1px] flex-1 bg-gray-100"></span>
              </h4>

              <form onSubmit={handleAdd} className="space-y-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1">Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#333333] focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all shadow-sm placeholder:text-gray-400"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1">Email</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    type="email"
                    className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#333333] focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all shadow-sm placeholder:text-gray-400"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1">Password</label>
                  <input
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Secure password"
                    type="password"
                    className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#333333] focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all shadow-sm placeholder:text-gray-400"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1">Department</label>
                  <div className="relative">
                    <select
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#333333] focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all shadow-sm appearance-none cursor-pointer"
                    >
                      <option value="Sales">Sales</option>
                      <option value="IT">IT</option>
                      <option value="Marketing">Marketing</option>
                    </select>
                  </div>
                </div>

                {form.role == "Admin" && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1">Admin Department</label>
                    <select
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#333333] focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all shadow-sm appearance-none cursor-pointer"
                    >
                      <option value="Sales">Sales</option>
                      <option value="IT">IT</option>
                      <option value="Marketing">Marketing</option>
                    </select>
                  </div>
                )}

                {form.role === "HR" && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1">HR Role Override</label>
                    <select 
                      name="role" 
                      value={form.role} 
                      onChange={handleChange}
                      className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#333333] focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all shadow-sm appearance-none cursor-pointer"
                    >
                      <option value="employee">Employee</option>
                    </select>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1">Role Assignment</label>
                  <div className="relative">
                    <select 
                      name="role" 
                      value={form.role} 
                      onChange={handleChange}
                      className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#333333] focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all shadow-sm appearance-none cursor-pointer"
                    >
                      <option value="employee">Employee</option>
                      <option value="HR">HR</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full mt-4 bg-gradient-to-r from-[#B8860B] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#B8860B] text-white font-black text-xs py-4 rounded-xl uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.3)] hover:shadow-[0_6px_20px_rgba(212,175,55,0.4)] hover:-translate-y-0.5 active:scale-95"
                >
                  Onboard
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT: EMPLOYEE LIST */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-8 min-h-full">
              
              {Array.isArray(employees) && employees.length > 0 && user?.role === "admin" ? (
                <div className="space-y-8">
                  
                  {/* ADMINS SECTION */}
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <h4 className="text-sm font-black text-[#333333] uppercase tracking-widest">Current Admins</h4>
                      <div className="h-[1px] bg-gray-100 flex-1"></div>
                    </div>
                    <ul className="space-y-3">
                      {employees
                        .filter((emp) => emp.role === "admin")
                        .map((emp) => (
                          <li key={emp._id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-[#F9FAFB] border border-gray-100 rounded-2xl hover:shadow-md hover:border-[#D4AF37]/30 transition-all duration-300 group gap-4 sm:gap-0">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-full bg-white text-[#D4AF37] font-black flex items-center justify-center border border-gray-200 shadow-sm shrink-0">
                                {emp.name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-[#333333]">{emp.name}</p>
                                <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider mt-0.5">
                                  {emp.department} <span className="text-[#D4AF37] px-1">•</span> {emp.role} <span className="text-[#D4AF37] px-1">•</span> <span className="normal-case tracking-normal">{emp.email}</span>
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleDelete(emp._id)}
                              className="text-[10px] font-bold text-red-500 bg-red-50 hover:bg-red-500 hover:text-white px-5 py-2.5 rounded-xl transition-all border border-red-100 hover:border-red-500 uppercase tracking-widest sm:opacity-0 sm:group-hover:opacity-100 self-end sm:self-auto"
                            >
                              Delete
                            </button>
                          </li>
                        ))}
                    </ul>
                  </div>

                  {/* HR SECTION */}
                  <div>
                    <div className="flex items-center gap-3 mb-6 mt-8">
                      <h4 className="text-sm font-black text-[#333333] uppercase tracking-widest">Current HR's</h4>
                      <div className="h-[1px] bg-gray-100 flex-1"></div>
                    </div>
                    <ul className="space-y-3">
                      {employees
                        .filter((emp) => emp.role === "HR")
                        .map((emp) => (
                          <li key={emp._id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-[#F9FAFB] border border-gray-100 rounded-2xl hover:shadow-md hover:border-[#D4AF37]/30 transition-all duration-300 group gap-4 sm:gap-0">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-full bg-white text-[#D4AF37] font-black flex items-center justify-center border border-gray-200 shadow-sm shrink-0">
                                {emp.name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-[#333333]">{emp.name}</p>
                                <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider mt-0.5">
                                  {emp.department} <span className="text-[#D4AF37] px-1">•</span> {emp.role} <span className="text-[#D4AF37] px-1">•</span> <span className="normal-case tracking-normal">{emp.email}</span>
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleDelete(emp._id)}
                              className="text-[10px] font-bold text-red-500 bg-red-50 hover:bg-red-500 hover:text-white px-5 py-2.5 rounded-xl transition-all border border-red-100 hover:border-red-500 uppercase tracking-widest sm:opacity-0 sm:group-hover:opacity-100 self-end sm:self-auto"
                            >
                              Delete
                            </button>
                          </li>
                        ))}
                    </ul>
                  </div>

                  {/* EMPLOYEES SECTION */}
                  <div>
                    {user?.role === "HR" && (
                      <>
                        <div className="flex items-center gap-3 mb-6 mt-8">
                          <h4 className="text-sm font-black text-[#333333] uppercase tracking-widest">Sales Employees</h4>
                          <div className="h-[1px] bg-gray-100 flex-1"></div>
                        </div>
                        <ul className="space-y-3 mb-8">
                          {employees
                            .filter(
                              (emp) =>
                                emp.role === "employee" &&
                                emp.department === "Sales"
                            )
                            .map((emp) => (
                              <li key={emp._id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-[#F9FAFB] border border-gray-100 rounded-2xl hover:shadow-md hover:border-[#D4AF37]/30 transition-all duration-300 group gap-4 sm:gap-0">
                                <div className="flex items-center gap-4">
                                  <div className="w-10 h-10 rounded-full bg-white text-[#D4AF37] font-black flex items-center justify-center border border-gray-200 shadow-sm shrink-0">
                                    {emp.name.charAt(0).toUpperCase()}
                                  </div>
                                  <div>
                                    <p className="text-sm font-bold text-[#333333]">{emp.name}</p>
                                    <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider mt-0.5">
                                      {emp.department} <span className="text-[#D4AF37] px-1">•</span> {emp.role} <span className="text-[#D4AF37] px-1">•</span> <span className="normal-case tracking-normal">{emp.email}</span>
                                    </p>
                                  </div>
                                </div>
                                <button
                                  onClick={() => handleDelete(emp._id)}
                                  className="text-[10px] font-bold text-red-500 bg-red-50 hover:bg-red-500 hover:text-white px-5 py-2.5 rounded-xl transition-all border border-red-100 hover:border-red-500 uppercase tracking-widest sm:opacity-0 sm:group-hover:opacity-100 self-end sm:self-auto"
                                >
                                  Delete
                                </button>
                              </li>
                            ))}
                        </ul>
                      </>
                    )}

                    <div className="flex items-center gap-3 mb-6 mt-8">
                      <h4 className="text-sm font-black text-[#333333] uppercase tracking-widest">Current Employees</h4>
                      <div className="h-px bg-gray-100 flex-1"></div>
                    </div>
                    <ul className="space-y-3">
                      {employees
                        .filter((emp) => emp.role === "employee")
                        .map((emp) => (
                          <li key={emp._id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-[#F9FAFB] border border-gray-100 rounded-2xl hover:shadow-md hover:border-[#D4AF37]/30 transition-all duration-300 group gap-4 sm:gap-0">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-full bg-white text-[#D4AF37] font-black flex items-center justify-center border border-gray-200 shadow-sm shrink-0">
                                {emp.name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-[#333333]">{emp.name}</p>
                                <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider mt-0.5">
                                  {emp.department} <span className="text-[#D4AF37] px-1">•</span> {emp.role} <span className="text-[#D4AF37] px-1">•</span> <span className="normal-case tracking-normal">{emp.email}</span>
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleDelete(emp._id)}
                              className="text-[10px] font-bold text-red-500 bg-red-50 hover:bg-red-500 hover:text-white px-5 py-2.5 rounded-xl transition-all border border-red-100 hover:border-red-500 uppercase tracking-widest sm:opacity-0 sm:group-hover:opacity-100 self-end sm:self-auto"
                            >
                              Delete
                            </button>
                          </li>
                        ))}
                    </ul>
                  </div>

                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 border border-gray-100">
                    <span className="text-2xl text-gray-300">!</span>
                  </div>
                  <p className="text-sm font-bold text-[#333333]">No records found.</p>
                  <p className="text-[11px] text-gray-400 mt-1 uppercase tracking-widest">Database is currently empty</p>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Employees;