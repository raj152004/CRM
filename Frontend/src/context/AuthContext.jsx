import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(
    () => localStorage.getItem("token") || null
  );

  const login = async (email, password, phone, department) => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, phone, department }),
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);

        //Store login time here
        localStorage.setItem("loginTime", Date.now());

        //Auto Mark-In for HR or Employee
        if (data.user.role !== "admin") {
          try {
            const attendanceRes = await fetch(
              "http://localhost:5000/api/attendance/mark-in",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${data.token}`,
                },
              }
            );

            const attendanceData = await attendanceRes.json();

            if (!attendanceRes.ok) {
              console.warn("Mark-in failed:", attendanceData.message);
            }
          } catch (err) {
            console.error("Mark-in error:", err);
          }
        }

        return true;
      } else {
        alert(data.message || "Login failed.");
        return false;
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Something went wrong.");
      return false;
    }
  };

  // const logout = async () => {
  //   if (user?.role !== "admin") {
  //     // First, check if report is submitted
  //     try {
  //       const checkRes = await fetch("http://localhost:5000/api/report/check", {
  //         method: "GET",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${token}`,
  //         },
  //       });

  //       const checkData = await checkRes.json();

  //       if (!checkRes.ok || !checkData.hasSubmittedReport) {
  //         alert("❌ Please submit your daily report before logging out.");
  //         return;
  //       }

  //       console.log("📤 Sending mark-out request with token:", token);

  //       // After Report Submission Now mark-out
  //       const markoutRes = await fetch(
  //         "http://localhost:5000/api/attendance/mark-out",
  //         {
  //           method: "POST",
  //           headers: {
  //             "Content-Type": "application/json",
  //             Authorization: `Bearer ${token}`,
  //           },
  //         }
  //       );
  //       console.log("📥 Mark-out response status:", markoutRes.status);
  //       const markoutData = await markoutRes.json();
  //       console.log("📥 Mark-out response body:", markoutData);

  //       if (!markoutRes.ok) {
  //         alert(markoutData.message || "❌ Mark-Out failed. Try again.");
  //         return;
  //       }
  //     } catch (error) {
  //       console.error("Logout/Mark-Out error:", error);
  //       alert("⚠️ Something went wrong while logging out.");
  //       return;
  //     }
  //   }

  //   // Clear auth if everything succeeded or if admin
  //   setUser(null);
  //   setToken(null);
  //   localStorage.removeItem("user");
  //   localStorage.removeItem("token");
  //   localStorage.removeItem("loginTime");
  // };
const logout = () => {
  setUser(null);
  setToken(null);
  localStorage.removeItem("user");
  localStorage.removeItem("token");
  localStorage.removeItem("loginTime");
  window.location.href = "/login";
};
  return (
    <AuthContext.Provider value={{ user, token, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
