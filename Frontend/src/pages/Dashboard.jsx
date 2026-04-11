import { useAuth } from "../context/AuthContext";
import AdminDashboard from "./Admindashboard";
import EmployeesDashboard from "./Employeesdashboard";
import HRDashboard from "./HRDashboard";
// import HR from "./HR";

const Dashboard = () => {
  const { user, loading } = useAuth();

  console.log("Dashboard loading:", loading);
  console.log("Dashboard user:", user);
  console.log("Dashboard role check:", user?.role);

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Unauthorized</div>;
  console.log(
    "Routing to:",
    user.role === "admin" ? "AdminDashboard" : "EmployeesDashboard"
  );
  return (
    <div style={{ padding: "2rem", backgroundColor: "#f9f9f9" }}>
      {user.role === "admin" ? <AdminDashboard /> : user.role === "HR" ? <HRDashboard /> : <EmployeesDashboard />}
    </div>
  );
};

export default Dashboard;
