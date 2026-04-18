import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { useAuth } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";
import socket from "./soket_io";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Employees from "./pages/Employees";
import Tasks from "./pages/task";
import Approval from "./pages/ApprovalPage";
import EmployeeReportPage from "./pages/EmployeeReportPage";
import Layout from "./layout/Layout";
import PrivateRoute from "./routes/PrivateRoute";
import Attendance from "./pages/Attendance";
import Profile from "./pages/Profile";
import HR from "./pages/HR";
import DailyReportPage from "./pages/DailyReport";
import AdminDailyReport from "./pages/AdminDailyReport";
import SalesLeads from "./pages/SalesLeads";
import AlertPage from "./pages/AlertPage";
import SelfAttendance from "./pages/SelfAttendance";
import Documentation from "./pages/Documentation";
import Helpdesk from "./pages/Helpdesk";
import Payment from "./pages/Payment";
import AssignLead  from "./pages/AssignLead";
<<<<<<< HEAD
import OrderConfirmedLeads from "./pages/OrderConfirmedLeads";

=======
import HRHelpdesk from "./pages/HRHelpdesk";
>>>>>>> 201d02db1dadb00c56e0b352d5636beb8f028b90

const App = () => {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (user?._id) {
      socket.emit("register", user._id);

      socket.on("new_notification", (notif) => {
        toast.info(notif.message);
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
            <Route path="tasks" element={
                user?.department === "Sales"
                ? <SalesLeads />
                    : <Tasks />
                 } />
            <Route path="customers" element={<Approval />} />
            <Route path="employee-report" element={<EmployeeReportPage />} />
            <Route path="daily-report" element={<DailyReportPage />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="admindailyreport" element={<AdminDailyReport />} />
            <Route path="salesLeads" element={<SalesLeads />} />
            <Route path="AssignLead" element={<AssignLead />} />
            <Route path="profile" element={<Profile />} />
            <Route path="Alert" element={<AlertPage />} />
            <Route path="my-attendance" element={<SelfAttendance />} />
            <Route path="documentation" element={<Documentation />} />
            <Route path="helpdesk" element={<Helpdesk />} />
            <Route path="payment" element={<Payment />} />
            <Route path="hrhelpdesk" element={<HRHelpdesk />} />

            <Route path="confirmed-orders" element={<OrderConfirmedLeads />} />

          </Route>
        </Routes>
      </NotificationProvider>
    </>
  );
};

export default App;