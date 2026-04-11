import React, { useEffect, useState } from "react";
import axios from "axios";
import { isToday } from 'date-fns';

const LeadList = ({ refreshFlag }) => {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("/api/lead", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setLeads(res.data);
      } catch (error) {
        console.error("Error fetching leads:", error);
      }
    };

    fetchLeads();
  }, [refreshFlag]);

  console.log(leads);

  return (
    <div className="lead-list-container">
      <h3 className="lead-list-title">Uploaded Leads</h3>
      {leads.length > 0 ? (
        <table className="lead-table">
          <thead>
            <tr>
              <th>RO Code</th>
              <th>Name</th>
              <th>Contact</th>
              <th>Address</th>
              <th>State</th>
              <th>Assigned To</th>
              <th>Source</th>
              <th>Excel File</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead._id}>
                <td>{lead.roCode}</td>
                <td>{lead.name}</td>
                <td>{lead.contact}</td>
                <td>{lead.address}</td>
                <td>{lead.state}</td>
                <td>
                  {lead.assignedTo?.name} ({lead.assignedTo?.email})
                </td>
                <td>{lead.source}</td>
                <td>
                  {lead.source === "excel" && lead.excelFileName ? (
                    <a
                      href={`/uploads/${lead.excelFileName}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {lead.excelFileName}
                    </a>
                  ) : (
                    "-"
                  )}
                </td>
                <td className="lead-date">
                  {isToday(lead.createdAt) && (
                    <span className="new-badge">New</span>
                  )}
                  {new Date(lead.createdAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No leads found.</p>
      )}
    </div>
  );
};

export default LeadList;
