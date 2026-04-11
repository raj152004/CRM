import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaBell } from "react-icons/fa";
import "./NotificationDropdown.css"; // optional for styling

const NotificationDropdown = ({ userId }) => {
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get(`/api/notifications/${userId}`);
      setNotifications(res.data);
    } catch (err) {
      console.error("Failed to fetch notifications", err);
    }
  };

  const markAsRead = async (id) => {
    try {
      await axios.put(`/api/notifications/mark-read/${id}`);
      fetchNotifications(); // refresh
    } catch (err) {
      console.error("Error marking as read", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  return (
    <div className="notification-container">
      <div className="bell-icon" onClick={() => setShowDropdown(!showDropdown)}>
        <FaBell />
        {notifications.some((n) => !n.isRead) && <span className="badge" />}
      </div>

      {showDropdown && (
        <div className="dropdown">
          {notifications.length === 0 ? (
            <p>No notifications</p>
          ) : (
            notifications.map((n) => (
              <div
                key={n._id}
                className={`notification ${n.isRead ? "read" : "unread"}`}
                onClick={() => markAsRead(n._id)}
              >
                {n.message}
                <span className="time">{new Date(n.createdAt).toLocaleString()}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;
