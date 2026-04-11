import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement
} from "chart.js";

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement);

const ITEmployeeDashboard = () => {
  const [statusSummary, setStatusSummary] = useState({ pending: 0, completed: 0, delayed: 0 });
  const [attendanceData, setAttendanceData] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchStatusSummary();
    fetchAttendance();
  }, []);

  const fetchStatusSummary = async () => {
    const { data } = await axios.get("/api/tasks/my/status-summary", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setStatusSummary(data);
  };

  const fetchAttendance = async () => {
    const { data } = await axios.get("/api/attendance/my", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setAttendanceData(data); // Expected: [{ date: '2025-08-01', status: 'Present' }, ...]
  };

  const totalTasks = statusSummary.pending + statusSummary.completed + statusSummary.delayed;

  // Attendance Graph Data
  const attendanceChartData = {
    labels: attendanceData.map(a => a.date),
    datasets: [
      {
        label: "Attendance",
        data: attendanceData.map(a => 
          a.status === "Present" ? 1 : a.status === "Half Day" ? 0.5 : 0
        ),
        backgroundColor: "#4CAF50"
      }
    ]
  };

  // Performance Chart Data
  const performanceData = {
    labels: ["Completed", "Pending", "Delayed"],
    datasets: [
      {
        data: [statusSummary.completed, statusSummary.pending, statusSummary.delayed],
        backgroundColor: ["#4CAF50", "#FFC107", "#F44336"]
      }
    ]
  };

  return (
    <div className="it-dashboard">

      {/* Overview Cards */}
      <div className="cards" style={{ display: "flex", gap: "20px" }}>
        <div className="card">Total Tasks: {totalTasks}</div>
        <div className="card">Pending: {statusSummary.pending}</div>
        <div className="card">Completed: {statusSummary.completed}</div>
        <div className="card">Delayed: {statusSummary.delayed}</div>
      </div>

      {/* Charts */}
      <div style={{ display: "flex", marginTop: "30px", gap: "50px" }}>
        <div style={{ width: "60%" }}>
          <h3>Attendance (This Month)</h3>
          <Bar data={attendanceChartData} />
        </div>
        <div style={{ width: "30%" }}>
          <h3>Performance</h3>
          <Doughnut data={performanceData} />
        </div>
      </div>
    </div>
  );
};

export default ITEmployeeDashboard;
