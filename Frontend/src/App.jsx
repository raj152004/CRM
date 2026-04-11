// // import React, { useEffect } from "react";
// // import { Routes, Route } from "react-router-dom";
// // import { ToastContainer, toast } from "react-toastify";
// // import { useAuth } from "./context/AuthContext";
// // import { NotificationProvider } from "./context/NotificationContext";
// // import socket from "./soket_io";

// // // Pages & Components
// // import Dashboard from "./pages/Dashboard";
// // import Login from "./pages/Login";
// // import Employees from "./pages/Employees";
// // import Tasks from "./pages/task";
// // import Approval from "./pages/ApprovalPage"; // HR Approval Page
// // import EmployeeReportPage from "./pages/EmployeeReportPage"; // Nayi File Import ki hai
// // import Layout from "./layout/Layout";
// // import PrivateRoute from "./routes/PrivateRoute";
// // import Attendance from "./pages/Attendance";
// // import Profile from "./pages/Profile";
// // import HR from "./pages/HR";
// // import DailyReportPage from "./pages/DailyReport";
// // import LeadsPage from "./pages/Leads";
// // import AdminDailyReport from "./pages/AdminDailyReport";
// // import SalesLeadList from "./pages/SalesLeads";
// // import Listing from "./components/Listing";
// // import AlertPage from "./pages/AlertPage";
// // import "./App.css";

// // const App = () => {
// //   const { user, loading } = useAuth();

// //   useEffect(() => {
// //     if (user?._id) {
// //       socket.emit("register", user._id);

// //       socket.on("new_notification", (notif) => {
// //         toast.info(notif.message);
// //         // if (fetchNotifications) fetchNotifications(); // Ensure fetchNotifications is defined if used
// //       });
// //     }

// //     return () => {
// //       socket.off("new_notification");
// //     };
// //   }, [user]);

// //   if (loading) return <div className="text-center mt-10 font-bold text-[#D4AF37]">Loading System...</div>;

// //   return (
// //     <>
// //       <NotificationProvider userId={user?._id}>
// //         <ToastContainer position="top-right" autoClose={3000} />
// //         <Routes>
// //           <Route path="/login" element={<Login />} />
          
// //           {/* Main Layout Protected Routes */}
// //           <Route
// //             path="/*"
// //             element={
// //               <PrivateRoute>
// //                 <Layout />
// //               </PrivateRoute>
// //             }
// //           >
// //             <Route path="dashboard" element={<Dashboard />} />
// //             <Route path="employees" element={<Employees />} />
// //             <Route path="HR" element={<HR />} />
// //             <Route path="tasks" element={<Tasks />} />
            
// //             {/* 1. MATCHED WITH SIDEBAR: HR Approval mapped to /customers */}
// //             <Route path="customers" element={<Approval />} /> 
            
// //             {/* 2. NEW ROUTE: Employee Report Page */}
// //             <Route path="employee-report" element={<EmployeeReportPage />} />

// //             <Route path="daily-report" element={<DailyReportPage />} />
// //             <Route path="attendance" element={<Attendance />} />
// //             <Route path="admindailyreport" element={<AdminDailyReport />} />
// //             <Route path="salesLeads" element={<SalesLeadList />} />
// //             <Route path="leads" element={<LeadsPage />} />
// //             <Route path="profile" element={<Profile />} />
// //             <Route path="listing" element={<Listing />} />
// //             <Route path="Alert" element={<AlertPage />} />
// //           </Route>
// //         </Routes>
// //       </NotificationProvider>
// //     </>
// //   );
// // };

// // export default App;

// import React, { useEffect } from "react";
// import { Routes, Route } from "react-router-dom";
// import { ToastContainer, toast } from "react-toastify";
// import { useAuth } from "./context/AuthContext";
// import { NotificationProvider } from "./context/NotificationContext";
// import socket from "./soket_io";

// // Pages & Components
// import Dashboard from "./pages/Dashboard";
// import Login from "./pages/Login";
// import Employees from "./pages/Employees";
// import Tasks from "./pages/task";
// import Approval from "./pages/ApprovalPage"; // HR Approval Page
// import EmployeeReportPage from "./pages/EmployeeReportPage"; // Nayi File Import ki hai
// import Layout from "./layout/Layout";
// import PrivateRoute from "./routes/PrivateRoute";
// import Attendance from "./pages/Attendance";
// import Profile from "./pages/Profile";
// import HR from "./pages/HR";
// import DailyReportPage from "./pages/DailyReport";
// import LeadsPage from "./pages/Leads";
// import AdminDailyReport from "./pages/AdminDailyReport";
// import SalesLeadList from "./pages/SalesLeads";
// import Listing from "./components/Listing";
// import AlertPage from "./pages/AlertPage";

// // --- TEEN NAYI FILES IMPORT KI GAYI HAIN YAHAN 👇 ---
// import SelfAttendance from "./pages/SelfAttendance";
// import Documentation from "./pages/Documentation";
// import Helpdesk from "./pages/Helpdesk";

// import "./App.css";

// const App = () => {
//   const { user, loading } = useAuth();

//   useEffect(() => {
//     if (user?._id) {
//       socket.emit("register", user._id);

//       socket.on("new_notification", (notif) => {
//         toast.info(notif.message);
//         // if (fetchNotifications) fetchNotifications(); // Ensure fetchNotifications is defined if used
//       });
//     }

//     return () => {
//       socket.off("new_notification");
//     };
//   }, [user]);

//   if (loading) return <div className="text-center mt-10 font-bold text-[#D4AF37]">Loading System...</div>;

//   return (
//     <>
//       <NotificationProvider userId={user?._id}>
//         <ToastContainer position="top-right" autoClose={3000} />
//         <Routes>
//           <Route path="/login" element={<Login />} />
          
//           {/* Main Layout Protected Routes */}
//           <Route
//             path="/*"
//             element={
//               <PrivateRoute>
//                 <Layout />
//               </PrivateRoute>
//             }
//           >
//             <Route path="dashboard" element={<Dashboard />} />
//             <Route path="employees" element={<Employees />} />
//             <Route path="HR" element={<HR />} />
//             <Route path="tasks" element={<Tasks />} />
            
//             {/* 1. MATCHED WITH SIDEBAR: HR Approval mapped to /customers */}
//             <Route path="customers" element={<Approval />} /> 
            
//             {/* 2. NEW ROUTE: Employee Report Page */}
//             <Route path="employee-report" element={<EmployeeReportPage />} />

//             <Route path="daily-report" element={<DailyReportPage />} />
//             <Route path="attendance" element={<Attendance />} />
//             <Route path="admindailyreport" element={<AdminDailyReport />} />
//             <Route path="salesLeads" element={<SalesLeadList />} />
//             <Route path="leads" element={<LeadsPage />} />
//             <Route path="profile" element={<Profile />} />
//             <Route path="listing" element={<Listing />} />
//             <Route path="Alert" element={<AlertPage />} />

//             {/* --- TEEN NAYE ROUTES YAHAN ADD KIYE GAYE HAIN 👇 --- */}
//             <Route path="my-attendance" element={<SelfAttendance />} />
//             <Route path="documentation" element={<Documentation />} />
//             <Route path="helpdesk" element={<Helpdesk />} />

//           </Route>
//         </Routes>
//       </NotificationProvider>
//     </>
//   );
// };

// export default App;

// import React, { useEffect } from "react";
// import { Routes, Route } from "react-router-dom";
// import { ToastContainer, toast } from "react-toastify";
// import { useAuth } from "./context/AuthContext";
// import { NotificationProvider } from "./context/NotificationContext";
// import socket from "./soket_io";

// // Pages & Components
// import Dashboard from "./pages/Dashboard";
// import Login from "./pages/Login";
// import Employees from "./pages/Employees";
// import Tasks from "./pages/task";
// import Approval from "./pages/ApprovalPage"; // HR Approval Page
// import EmployeeReportPage from "./pages/EmployeeReportPage"; // Nayi File Import ki hai
// import Layout from "./layout/Layout";
// import PrivateRoute from "./routes/PrivateRoute";
// import Attendance from "./pages/Attendance";
// import Profile from "./pages/Profile";
// import HR from "./pages/HR";
// import DailyReportPage from "./pages/DailyReport";
// import LeadsPage from "./pages/Leads";
// import AdminDailyReport from "./pages/AdminDailyReport";
// import SalesLeadList from "./pages/SalesLeads";
// import Listing from "./components/Listing";
// import AlertPage from "./pages/AlertPage";
// import "./App.css";

// const App = () => {
//   const { user, loading } = useAuth();

//   useEffect(() => {
//     if (user?._id) {
//       socket.emit("register", user._id);

//       socket.on("new_notification", (notif) => {
//         toast.info(notif.message);
//         // if (fetchNotifications) fetchNotifications(); // Ensure fetchNotifications is defined if used
//       });
//     }

//     return () => {
//       socket.off("new_notification");
//     };
//   }, [user]);

//   if (loading) return <div className="text-center mt-10 font-bold text-[#D4AF37]">Loading System...</div>;

//   return (
//     <>
//       <NotificationProvider userId={user?._id}>
//         <ToastContainer position="top-right" autoClose={3000} />
//         <Routes>
//           <Route path="/login" element={<Login />} />
          
//           {/* Main Layout Protected Routes */}
//           <Route
//             path="/*"
//             element={
//               <PrivateRoute>
//                 <Layout />
//               </PrivateRoute>
//             }
//           >
//             <Route path="dashboard" element={<Dashboard />} />
//             <Route path="employees" element={<Employees />} />
//             <Route path="HR" element={<HR />} />
//             <Route path="tasks" element={<Tasks />} />
            
//             {/* 1. MATCHED WITH SIDEBAR: HR Approval mapped to /customers */}
//             <Route path="customers" element={<Approval />} /> 
            
//             {/* 2. NEW ROUTE: Employee Report Page */}
//             <Route path="employee-report" element={<EmployeeReportPage />} />

//             <Route path="daily-report" element={<DailyReportPage />} />
//             <Route path="attendance" element={<Attendance />} />
//             <Route path="admindailyreport" element={<AdminDailyReport />} />
//             <Route path="salesLeads" element={<SalesLeadList />} />
//             <Route path="leads" element={<LeadsPage />} />
//             <Route path="profile" element={<Profile />} />
//             <Route path="listing" element={<Listing />} />
//             <Route path="Alert" element={<AlertPage />} />
//           </Route>
//         </Routes>
//       </NotificationProvider>
//     </>
//   );
// };

// export default App;

import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { useAuth } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";
import socket from "./soket_io";

// Pages & Components
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Employees from "./pages/Employees";
import Tasks from "./pages/task";
import Approval from "./pages/ApprovalPage"; // HR Approval Page
import EmployeeReportPage from "./pages/EmployeeReportPage"; // Nayi File Import ki hai
import Layout from "./layout/Layout";
import PrivateRoute from "./routes/PrivateRoute";
import Attendance from "./pages/Attendance";
import Profile from "./pages/Profile";
import HR from "./pages/HR";
import DailyReportPage from "./pages/DailyReport";
import LeadsPage from "./pages/Leads";
import AdminDailyReport from "./pages/AdminDailyReport";
import SalesLeadList from "./pages/SalesLeads";
import Listing from "./components/Listing";
import AlertPage from "./pages/AlertPage";

// --- TEEN NAYI FILES IMPORT KI GAYI HAIN YAHAN 👇 ---
import SelfAttendance from "./pages/SelfAttendance";
import Documentation from "./pages/Documentation";
import Helpdesk from "./pages/Helpdesk";

// --- NAYI PAYMENT FILE YAHAN IMPORT KI HAI 👇 ---
import Payment from "./pages/Payment";

import "./App.css";

const App = () => {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (user?._id) {
      socket.emit("register", user._id);

      socket.on("new_notification", (notif) => {
        toast.info(notif.message);
        // if (fetchNotifications) fetchNotifications(); // Ensure fetchNotifications is defined if used
      });
    }

    return () => {
      socket.off("new_notification");
    };
  }, [user]);

  if (loading) return <div className="text-center mt-10 font-bold text-[#D4AF37]">Loading System...</div>;

  return (
    <>
      <NotificationProvider userId={user?._id}>
        <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Main Layout Protected Routes */}
          <Route
            path="/*"
            element={
              <PrivateRoute>
                <Layout />
              </PrivateRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="employees" element={<Employees />} />
            <Route path="HR" element={<HR />} />
            <Route path="tasks" element={<Tasks />} />
            
            {/* 1. MATCHED WITH SIDEBAR: HR Approval mapped to /customers */}
            <Route path="customers" element={<Approval />} /> 
            
            {/* 2. NEW ROUTE: Employee Report Page */}
            <Route path="employee-report" element={<EmployeeReportPage />} />

            <Route path="daily-report" element={<DailyReportPage />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="admindailyreport" element={<AdminDailyReport />} />
            <Route path="salesLeads" element={<SalesLeadList />} />
            <Route path="leads" element={<LeadsPage />} />
            <Route path="profile" element={<Profile />} />
            <Route path="listing" element={<Listing />} />
            <Route path="Alert" element={<AlertPage />} />

            {/* --- TEEN NAYE ROUTES YAHAN ADD KIYE GAYE HAIN 👇 --- */}
            <Route path="my-attendance" element={<SelfAttendance />} />
            <Route path="documentation" element={<Documentation />} />
            <Route path="helpdesk" element={<Helpdesk />} />
            
            {/* --- NAYA PAYMENT ROUTE YAHAN ADD KIYA HAI 👇 --- */}
            <Route path="payment" element={<Payment />} />

          </Route>
        </Routes>
      </NotificationProvider>
    </>
  );
};

export default App;