import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminLeadUpdates = () => {
  const [updates, setUpdates] = useState([]);

  useEffect(() => {
    fetchUpdates();
  }, []);

  const fetchUpdates = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("/api/admin/sales-lead-updates", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUpdates(res.data);
    } catch (error) {
      console.error("Error fetching updates:", error);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `/api/sales-lead-updates/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchUpdates();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  return (
    <div className="lead-list-container">
      <h3>Sales Lead Updates (Admin View)</h3>
      {updates.length > 0 ? (
        <table className="lead-table">
          <thead>
            <tr>
              <th>RO Code</th>
              <th>Name</th>
              <th>Contact</th>
              <th>Address</th>
              <th>State</th>
              <th>Description</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {updates.map((u) => (
              <tr key={u._id}>
                <td>{u.leadId?.roCode}</td>
                <td>{u.leadId?.name}</td>
                <td>{u.leadId?.contact}</td>
                <td>{u.leadId?.address}</td>
                <td>{u.leadId?.state}</td>
                <td>{u.description}</td>
                <td>{u.status}</td>
                <td>
                  <select
                    value={u.status}
                    onChange={(e) => handleStatusChange(u._id, e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="Follow-Up">Follow-Up</option>
                    <option value="Not Interested">Not Interested</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No updates found.</p>
      )}
    </div>
  );
};

export default AdminLeadUpdates;
