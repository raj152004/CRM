import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import {
  FaTachometerAlt,
  FaUsers,
  FaUserCheck,
  FaTasks,
  FaSignOutAlt,
  FaAngleDoubleLeft,
  FaAngleDoubleRight,
  FaBars,
  FaTimes,
  FaLayerGroup,
  FaClipboardList,
  FaChartLine,
  FaCalendarCheck,
  FaUserTie,
  FaUserShield,
  FaFingerprint,
  FaFileInvoice,
  FaChartBar,
  FaEdit,
  FaBullhorn,
  FaFilter,
  FaClipboardCheck,
  FaFileSignature,
  FaBell,
  FaHistory,
  FaFolderOpen,
  FaHeadset,
  FaMoneyCheckAlt,
  FaUserPlus
} from "react-icons/fa";
import { ImProfile } from "react-icons/im";
import AttendanceClock from "../components/Clock";

const Layout = () => {
  const { logout, user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
<<<<<<< HEAD
=======

>>>>>>> dee2e008632449302a3d66e9a55cf33644fe4ac6
  const [alertCount, setAlertCount] = useState(0);
  const [requestCount, setRequestCount] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        if (user?.role === "HR") {
          const reqRes = await axios.get("http://localhost:5000/api/hr/requests", {
            headers: { Authorization: `Bearer ${token}` }
          });
<<<<<<< HEAD

          // Counting all pending requests
          let pendingCount = 0;
          if (Array.isArray(reqRes.data)) {
            pendingCount = reqRes.data.length;
          } else if (typeof reqRes.data === "object") {
            pendingCount =
=======
          
          let pendingCount = 0;
          if (Array.isArray(reqRes.data)) {
            pendingCount = reqRes.data.length; 
          } else if (typeof reqRes.data === "object") {
            pendingCount = 
>>>>>>> dee2e008632449302a3d66e9a55cf33644fe4ac6
              (reqRes.data.leaves?.filter(r => r.status === 'pending').length || 0) +
              (reqRes.data.lateRequests?.filter(r => r.lateStatus === 'pending').length || 0) +
              (reqRes.data.halfDays?.filter(r => r.status === 'pending').length || 0);
          }
          setRequestCount(pendingCount);
        }
      } catch (error) {
        console.error("Error fetching notification counts:", error);
      }
    };

    fetchCounts();
    const interval = setInterval(fetchCounts, 10000);
    return () => clearInterval(interval);
  }, [user]);

  const getPageTitle = (path) => {
    const titles = {
      "/dashboard": "Dashboard Overview",
      "/profile": "User Profile",
      "/listing": "Property Listings",
      "/employees": "Employee Directory",
      "/customers": "Client Database",
      "/admindailyreport": "Daily Business Report",
      "/leads": "Lead Management",
      "/attendance": "Attendance Logs",
      "/tasks": "Task Management",
      "/HR": "Staff Registry",
      "/salesLeads": "Sales Pipeline",
      "/daily-report": "Work Report Card",
      "/my-attendance": "Self Attendance",
      "/documentation": "Vault & Documents",
      "/helpdesk": "Support Tickets",
      "/payment": "Payroll Management"
    };
    return titles[path] || "System Active";
  };

  const toggleSidebar = () => {
    if (window.innerWidth <= 1024) {
      setIsMobileOpen(!isMobileOpen);
    } else {
      setIsCollapsed(!isCollapsed);
    }
  };

  const closeMobileMenu = () => {
    if (window.innerWidth <= 1024) {
      setIsMobileOpen(false);
    }
  };

  const isActive = (path) => {
    return location.pathname === path
      ? "bg-gray-100 text-black border-l-4 border-[#D4AF37] shadow-xl font-black scale-[1.02]"
      : "text-gray-500 hover:text-black hover:bg-[#E8E8E8]";
  };

  return (
    <div className="flex min-h-screen bg-[#F5F5F5] text-black transition-all font-sans">

      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#F5F5F5]/90 backdrop-blur-md border-b border-[#D4AF37]/20 z-40 flex items-center justify-between px-6 shadow-sm">
        <h2 className="text-xl font-black italic tracking-tighter text-[#D4AF37]">CRM</h2>
        <button onClick={toggleSidebar} className="text-black p-2 bg-white rounded-lg shadow-sm">
          {isMobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

<<<<<<< HEAD
      {/* SIDEBAR */}
=======
>>>>>>> dee2e008632449302a3d66e9a55cf33644fe4ac6
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 transition-all duration-300 ease-in-out border-r border-[#D4AF37]/10
          bg-white lg:sticky lg:top-0 lg:h-screen 
          ${isCollapsed ? "lg:w-24" : "lg:w-72"} 
          ${isMobileOpen ? "translate-x-0 w-full" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <div className="flex flex-col h-screen shadow-2xl lg:shadow-none bg-white">

          <div className={`h-24 flex-shrink-0 flex items-center ${isCollapsed && !isMobileOpen ? "justify-center" : "justify-between px-6"} border-b border-[#F5F5F5]`}>
            {(!isCollapsed || isMobileOpen) && (
              <h2 className="text-2xl font-black italic tracking-tighter bg-linear-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B] bg-clip-text text-transparent">
                CRM
              </h2>
            )}
            <button
              onClick={toggleSidebar}
              className="hidden lg:flex text-[#D4AF37] hover:bg-[#F5F5F5] p-2 rounded-xl transition-all border border-transparent hover:border-[#D4AF37]/20"
            >
              {isCollapsed ? <FaAngleDoubleRight size={20} /> : <FaAngleDoubleLeft size={20} />}
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto py-4 px-4 space-y-2 custom-scrollbar">

            {user?.role === "admin" && (
              <div className="space-y-1">
                <p className={`text-[9px] font-black tracking-[0.4em] text-[#D4AF37] mb-4 px-3 ${isCollapsed && !isMobileOpen ? "hidden" : "block"}`}>MANAGEMENT</p>
                <SidebarLink to="/dashboard" icon={<FaTachometerAlt />} label="Dashboard" active={isActive("/dashboard")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/profile" icon={<ImProfile />} label="Profile" active={isActive("/profile")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/HR" icon={<FaUserTie />} label="Employees" active={isActive("/HR")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/customers" icon={<FaUserShield />} label="Approval" active={isActive("/customers")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/attendance" icon={<FaFingerprint />} label="Attendance Logs" active={isActive("/attendance")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/tasks" icon={<FaEdit />} label="Assign Tasks" active={isActive("/tasks")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/payment" icon={<FaMoneyCheckAlt />} label="Payroll (Salary)" active={isActive("/payment")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/Alert" icon={<FaBullhorn />} label="Alert" active={isActive("/Alert")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <div className="border-t border-gray-100 my-2 pt-2"></div>
                <SidebarLink to="/SalesLeads" icon={<FaTasks />} label="Leads" active={isActive("/SalesLeads")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/AssignLead" icon={<FaTasks />} label="Assign lead" active={isActive("/AssignLead")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
              </div>
            )}

            {/* HR LINKS */}
            {user?.role === "HR" && (
              <div className="space-y-1">
                <p className={`text-[9px] font-black tracking-[0.4em] text-[#D4AF37] mb-4 px-3 ${isCollapsed && !isMobileOpen ? "hidden" : "block"}`}>MANAGEMENT</p>
                <SidebarLink to="/dashboard" icon={<FaTachometerAlt />} label="Dashboard" active={isActive("/dashboard")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/profile" icon={<ImProfile />} label="Profile" active={isActive("/profile")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/HR" icon={<FaUserTie />} label="Employees" active={isActive("/HR")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/customers" icon={<FaUserShield />} label="Approval" badge={requestCount} active={isActive("/customers")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/attendance" icon={<FaFingerprint />} label="Attendance Logs" active={isActive("/attendance")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/daily-report" icon={<FaFileInvoice />} label="Daily-Report" active={isActive("/daily-report")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/employee-report" icon={<FaChartBar />} label="Employee-Report" active={isActive("/employee-report")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/tasks" icon={<FaEdit />} label="Assign Tasks" active={isActive("/tasks")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/payment" icon={<FaMoneyCheckAlt />} label="Payroll (Salary)" active={isActive("/payment")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/Alert" icon={<FaBullhorn />} label="Alert" badge={alertCount} active={isActive("/Alert")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />

                <div className="border-t border-gray-100 my-2 pt-2"></div>
                <SidebarLink to="/my-attendance" icon={<FaHistory />} label="Self Attendance" active={isActive("/my-attendance")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/documentation" icon={<FaFolderOpen />} label="Documentation" active={isActive("/documentation")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/HRHelpdesk" icon={<FaHeadset />} label="Support Tickets" active={isActive("/HRHelpdesk")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/confirmed-orders" icon={<FaUserTie />} label="Leads" active={isActive("/confirmed-orders")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/AssignLead" icon={<FaUserPlus />} label="Assign lead" active={isActive("/AssignLead")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
              </div>
            )}

            {/* EMPLOYEE LINKS */}
            {user?.role === "employee" && (
              <div className="space-y-1">
                <p className={`text-[9px] font-black tracking-[0.4em] text-[#D4AF37] mb-4 px-3 ${isCollapsed && !isMobileOpen ? "hidden" : "block"}`}>OPERATIONS</p>
                <SidebarLink to="/dashboard" icon={<FaTachometerAlt />} label="Overview" active={isActive("/dashboard")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/profile" icon={<ImProfile />} label="Settings" active={isActive("/profile")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink
<<<<<<< HEAD
                  to="/tasks"
                  icon={<FaClipboardCheck />}
                  label={user?.department === "Sales" ? "Assign Lead" : "Assignments"}
                  active={isActive("/tasks")}
                  isCollapsed={isCollapsed && !isMobileOpen}
                  onClick={closeMobileMenu}
                />
                <SidebarLink
                  to="/confirmed-orders"
                  icon={<FaClipboardCheck />}
                  label="Lead"
                  active={isActive("/confirmed-orders")}
                  isCollapsed={isCollapsed && !isMobileOpen}
                  onClick={closeMobileMenu}
                />
=======
                    to="/tasks"
                       icon={<FaClipboardCheck />}
                       label={user?.department === "Sales" ? "Assign Lead" : "Assignments"}
                        active={isActive("/tasks")}
                         isCollapsed={isCollapsed && !isMobileOpen}
                         onClick={closeMobileMenu}
                      />
                     <SidebarLink to="/confirmed-orders" icon={<FaUserTie />} label="Leads" active={isActive("/confirmed-orders")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />

>>>>>>> dee2e008632449302a3d66e9a55cf33644fe4ac6
                <SidebarLink to="/daily-report" icon={<FaFileSignature />} label="Work Report" active={isActive("/daily-report")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/Alert" icon={<FaBell />} label="Alert" badge={alertCount} active={isActive("/Alert")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />

                <div className="border-t border-gray-100 my-2 pt-2"></div>
                <SidebarLink to="/my-attendance" icon={<FaHistory />} label="Self Attendance" active={isActive("/my-attendance")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/documentation" icon={<FaFolderOpen />} label="Documentation" active={isActive("/documentation")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
                <SidebarLink to="/helpdesk" icon={<FaHeadset />} label="Raise Ticket" active={isActive("/helpdesk")} isCollapsed={isCollapsed && !isMobileOpen} onClick={closeMobileMenu} />
              </div>

            )}
          </nav>

<<<<<<< HEAD
          <div className={`border-t border-[#F5F5F5] space-y-4 bg-white mt-auto ${isCollapsed && !isMobileOpen ? "p-4" : "p-6"}`}>
=======
         <div className={`border-t border-[#F5F5F5] space-y-4 bg-white mt-auto ${isCollapsed && !isMobileOpen ? "p-4" : "p-6"}`}>
  
  <div className={`${isCollapsed && !isMobileOpen ? "scale-90 origin-center" : "block"}`}>
    <AttendanceClock isCollapsed={isCollapsed && !isMobileOpen} />
  </div>
>>>>>>> dee2e008632449302a3d66e9a55cf33644fe4ac6

            {/* CLOCK WIDGET */}
            <div className={`${isCollapsed && !isMobileOpen ? "scale-90 origin-center" : "block"}`}>
              <AttendanceClock isCollapsed={isCollapsed && !isMobileOpen} />
            </div>

            {/* LOGOUT BUTTON */}
            <button
              onClick={() => { logout(); closeMobileMenu(); }}
              title="Logout"
              className={`
      flex items-center justify-center rounded-xl transition-all duration-300 font-black uppercase text-[10px] tracking-widest active:scale-95
      ${isCollapsed && !isMobileOpen
                  ? "w-10 h-10 mx-auto text-red-500 bg-red-50 hover:bg-red-500 hover:text-white shadow-sm"
                  : "w-full gap-3 px-4 py-3 text-red-600 bg-red-50 hover:bg-red-100"
                }
    `}
<<<<<<< HEAD
            >

              <FaSignOutAlt size={isCollapsed && !isMobileOpen ? 18 : 16} className={isCollapsed && !isMobileOpen ? "ml-1" : ""} />
              {(!isCollapsed || isMobileOpen) && <span>Logout</span>}
            </button>

          </div>
=======
  >
    <FaSignOutAlt size={isCollapsed && !isMobileOpen ? 18 : 16} className={isCollapsed && !isMobileOpen ? "ml-1" : ""} />
    
    {(!isCollapsed || isMobileOpen) && <span>Logout</span>}
  </button>
  
</div>
>>>>>>> dee2e008632449302a3d66e9a55cf33644fe4ac6

        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* TOP NAVBAR */}
        <header className="hidden lg:flex h-20 bg-[#F5F5F5]/80 backdrop-blur-xl border-b border-[#D4AF37]/10 px-10 items-center justify-between sticky top-0 z-30">
          <div className="flex flex-col">
            <h3 className="text-xl font-bold tracking-tight text-gray-800 italic uppercase">
              {getPageTitle(location.pathname).split(' ')[0]} <span className="text-[#D4AF37]">{getPageTitle(location.pathname).split(' ').slice(1).join(' ')}</span>
            </h3>
            <p className="text-[9px] font-black text-[#B8860B] uppercase tracking-[0.4em]">Clearance: {user?.role}</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-sm font-black text-gray-900 leading-none mb-1 uppercase">{user?.name}</p>
              <p className="text-[9px] text-[#D4AF37] font-mono tracking-widest font-bold uppercase">UID: {user?._id?.slice(-5).toUpperCase()}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-black border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-black text-lg shadow-lg shadow-black/20">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-10 flex-1 mt-16 lg:mt-0 overflow-y-auto custom-scrollbar bg-[#F5F5F5]">
          <Outlet />
        </div>
      </main>

      {isMobileOpen && (
        <div onClick={closeMobileMenu} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden" />
      )}
    </div>
  );
};

const SidebarLink = ({ to, icon, label, active, isCollapsed, onClick, badge }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`flex items-center py-4 px-4 rounded-xl transition-all duration-300 group ${active} ${isCollapsed ? "justify-center px-0 mx-2" : "gap-4 mx-2"
      } relative`}
  >
    <div className="relative flex items-center justify-center">
      <span className={`text-xl transition-transform group-hover:scale-110 ${active.includes("bg-black") ? "text-[#D4AF37]" : "text-gray-400 group-hover:text-[#D4AF37]"}`}>
        {icon}
      </span>
      {isCollapsed && badge > 0 && (
        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[8px] font-black w-4 h-4 flex items-center justify-center rounded-full animate-pulse shadow-md">
          {badge}
        </span>
      )}
    </div>

    {!isCollapsed && (
      <div className="flex-1 flex items-center justify-between">
        <span className="text-[10px] font-black uppercase tracking-widest truncate">{label}</span>
        {badge > 0 && (
          <span className="bg-red-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-md animate-pulse">
            {badge}
          </span>
        )}
      </div>
    )}
  </Link>
);

export default Layout;