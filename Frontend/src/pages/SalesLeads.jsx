import React, { useEffect, useState } from "react";
import axios from "axios";
import { isToday } from "date-fns";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import "react-toastify/dist/ReactToastify.css";
import Listings from "../components/EmployeesClickMe";

const SalesLeadList = () => {
  const { user } = useAuth();
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [descriptions, setDescriptions] = useState({});
  const [statuses, setStatuses] = useState({});
  const [selectedLead, setSelectedLead] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [savedLeads, setSavedLeads] = useState(() => {
    const saved = localStorage.getItem("savedLeads");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("/api/lead/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setLeads(res.data);
      } catch (error) {
        console.error("Error fetching leads:", error);
      }
    };
    fetchLeads();
  }, []);

  const handleDescriptionChange = (leadId, value) => {
    setDescriptions((prev) => ({
      ...prev,
      [leadId]: value,
    }));
  };

  const handleStatusChange = (leadId, value) => {
    setStatuses((prev) => ({
      ...prev,
      [leadId]: value,
    }));
  };

  const handleSaveDescription = async (leadId) => {
    try {
      const payload = {
        leadId: leadId,
        employeeId: user._id,
        description: descriptions[leadId],
        status: statuses[leadId] || "",
      };

      await axios.post("/api/sales-updates", payload);
      toast.success("Saved successfully");

      const updated = [...savedLeads, leadId];
      setSavedLeads(updated);
      localStorage.setItem("savedLeads", JSON.stringify(updated));
    } catch (error) {
      console.error("Error saving:", error);
      toast.error("Failed to save");
    }
  };

  const clearSavedLeads = () => {
    setSavedLeads([]);
    localStorage.removeItem("savedLeads");
  };

  const filteredLeads = leads.filter((lead) => {
    const name = lead.name?.toString().toLowerCase() || "";
    const code = lead.roCode?.toString().toLowerCase() || "";
    const searchTerm = search.toLowerCase();

    return name.includes(searchTerm) || code.includes(searchTerm);
  });

  const handleOpenModal = (lead) => {
    setSelectedLead(lead); // used in description or display
    setShowModal(true); // show popup component
  };

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const token = localStorage.getItem("token");

        const [leadsRes, productsRes, projectsRes] = await Promise.all([
          axios.get("/api/lead/", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          // axios.get("/api/listing/products"),
          // axios.get("/api/listing/projects"),
        ]);

        setLeads(leadsRes.data);
        // setProducts(productsRes.data);
        // setProjects(projectsRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchInitialData();
  }, []);

  const appendToDescription = (text) => {
    setDescriptions((prev) => ({
      ...prev,
      [selectedLead._id]: (prev[selectedLead._id] || "") + " " + text,
    }));
  };

  return (
    <div className="container">
      <h2>Sales Leads</h2>
      <input
        type="text"
        placeholder="Search leads..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "5px", width: "300px", marginBottom: "10px" }}
      />
      <table className="lead-table">
        <thead>
          <tr>
            <th>RO Code</th>
            <th>Name</th>
            <th>Contact</th>
            <th>Address</th>
            <th>State</th>
            <th>Date</th>
            <th>Status</th>
            <th>Call</th>
            <th>Listing</th>
            <th>Description</th>
            <th>Save</th>
          </tr>
        </thead>
        <tbody>
          {filteredLeads.map((lead) => (
            <tr
              key={lead._id}
              style={{
                backgroundColor: isToday(new Date(lead.createdAt))
                  ? "#f0f8ff"
                  : "white",
              }}
            >
              <td>{lead.roCode}</td>
              <td>{lead.name}</td>
              <td>{lead.contact}</td>
              <td>{lead.address}</td>
              <td>{lead.state}</td>
              <td>
                {isToday(new Date(lead.createdAt)) && (
                  <span className="new-badge">New</span>
                )}
                {new Date(lead.createdAt).toLocaleDateString("en-IN")}
              </td>

              <td>
                <select
                  value={statuses[lead._id] || ""}
                  onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                >
                  <option value="">-- Select --</option>
                  <option value="Follow-Up">Follow-Up</option>
                  <option value="Pending">Pending</option>
                  <option value="Not Interested">Not Interested</option>
                  <option value="Completed">Complete</option>
                </select>
              </td>

              <td>
                <a href={`tel:${lead.contact}`} style={{ color: "blue" }}>
                  📞 Call
                </a>
              </td>

              <td>
                <button
                  onClick={() => {
                    setSelectedLead(lead);
                    setModalOpen(true);
                  }}
                  className="bg-purple-600 text-white px-2 py-1 rounded"
                >
                  Click Me
                </button>
              </td>

              <td>
                <textarea
                  rows="2"
                  cols="25"
                  placeholder="Enter requirement..."
                  value={descriptions[lead._id] || ""}
                  onChange={(e) =>
                    handleDescriptionChange(lead._id, e.target.value)
                  }
                />
              </td>

              <td>
                {savedLeads.includes(lead._id) ? (
                  <span
                    style={{
                      fontWeight: "bold",
                      color:
                        lead.status === "Completed"
                          ? "green"
                          : lead.status === "Not Interested"
                          ? "red"
                          : lead.status === "Follow-Up"
                          ? "orange"
                          : "blue", // For pending or default
                    }}
                  >
                    {statuses[lead._id] || "Saved"}
                  </span>
                ) : (
                  <button onClick={() => handleSaveDescription(lead._id)}>
                    Save
                  </button>
                )}

                {console.log("saved", savedLeads)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Listings
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedLead={selectedLead}
        appendToDescription={appendToDescription}
      />
    </div>
  );
};

export default SalesLeadList;
