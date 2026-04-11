import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useOutsideClick } from "/hook/useOutsideClick";

const ReportModal = ({ email, onClose, filterType, filterValue }) => {
  const [reports, setReports] = useState([]);
  const modalRef = useRef();

  useOutsideClick(modalRef, onClose);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`/api/reports/by-user`, {
          params: {
            email,
            filterType,
            filterValue,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setReports(res.data);
      } catch (err) {
        console.error("Failed to fetch reports:", err);
      }
    };

    if (email) fetchReports();
  }, [email, filterType, filterValue]);

  return (
    <div className="modal-backdrop">
      <div className="modal-content" ref={modalRef}>
        <h2>Reports for {email}</h2>
        <button onClick={onClose}>Close</button>
        <ul>
          {reports.length > 0 ? (
            reports.map((r, i) => (
              <li key={i}>
                {r.date} - {r.description}
              </li>
            ))
          ) : (
            <li>No reports found</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default ReportModal;
