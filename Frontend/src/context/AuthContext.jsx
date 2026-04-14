// import React, { createContext, useContext, useEffect, useState } from "react";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(() => {
//     const savedUser = localStorage.getItem("user");
//     return savedUser ? JSON.parse(savedUser) : null;
//   });

//   const [token, setToken] = useState(
//     () => localStorage.getItem("token") || null
//   );

//   const login = async (email, password, phone, department) => {
//     try {
//       const res = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ email, password, phone, department }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setUser(data.user);
//         setToken(data.token);
//         localStorage.setItem("user", JSON.stringify(data.user));
//         localStorage.setItem("token", data.token);

//         //Store login time here
//         localStorage.setItem("loginTime", Date.now());

//         //Auto Mark-In for HR or Employee
//         if (data.user.role !== "admin") {
//           try {
//             const attendanceRes = await fetch(
//               "http://localhost:5000/api/attendance/punch-in",
//               {
//                 method: "POST",
//                 headers: {
//                   "Content-Type": "application/json",
//                   Authorization: `Bearer ${data.token}`,
//                 },
//               }
//             );

//             const attendanceData = await attendanceRes.json();

//             if (!attendanceRes.ok) {
//               console.warn("Mark-in failed:", attendanceData.message);
//             }
//           } catch (err) {
//             console.error("Mark-in error:", err);
//           }
//         }

//         return true;
//       } else {
//         alert(data.message || "Login failed.");
//         return false;
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       alert("Something went wrong.");
//       return false;
//     }
//   };

//   const logout = () => {
//     setUser(null);
//     setToken(null);
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//     localStorage.removeItem("loginTime");
//     window.location.href = "/login";
//   };
//   return (
//     <AuthContext.Provider value={{ user, token, login, logout, setUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);

import React, { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast"; // Toast notification ke liye

export const AuthContext = createContext();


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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, phone, department }),
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);
        localStorage.setItem("loginTime", Date.now());

        if (data.user.role !== "admin") {
          try {
            await fetch("http://localhost:5000/api/attendance/punch-in", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${data.token}`,
              },
            });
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

  // ✅ LOGOUT VALIDATION LOGIC ADDED HERE
  const logout = async () => {
    // Admin ko bina kisi check ke logout hone do
    if (user?.role === "admin") {
      performActualLogout();
      return;
    }

    try {
      // 1. Backend se pucho ki kya Punch-out aur Report ho gayi hai?
      const res = await fetch("http://localhost:5000/api/attendance/check-logout-status", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        if (data.canLogout) {
          // Sab kaam ho gaya hai, logout karo
          performActualLogout();
        } else {
          // Kaam baki hai, error dikhao aur logout roko
          toast.error(data.message || "Please complete Punch-out and Daily Report first!", {
            duration: 5000,
            style: { border: '1px solid #D4AF37', padding: '16px', color: '#333' },
          });
        }
      } else {
        toast.error("Logout check failed. Try again.");
      }
    } catch (err) {
      console.error("Logout verification error:", err);
      // Agar server down hai toh safety ke liye logout karne de sakte hain ya error dikha sakte hain
      toast.error("Server connection lost.");
    }
  };

  // ✅ Actual Logout Action
  const performActualLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("loginTime");
    toast.success("Logged out successfully");
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
