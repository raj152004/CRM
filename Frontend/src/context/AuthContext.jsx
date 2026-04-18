// import React, { createContext, useContext, useEffect, useState } from "react";
// import toast from "react-hot-toast"; 

// export const AuthContext = createContext();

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
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password, phone, department }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setUser(data.user);
//         setToken(data.token);
//         localStorage.setItem("user", JSON.stringify(data.user));
//         localStorage.setItem("token", data.token);
//         localStorage.setItem("loginTime", Date.now());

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

//   const logout = async () => {
//     if (user?.role === "admin" || user?.role === "HR") {
//       performActualLogout();
//       return;
//     }

//     try {
//       const res = await fetch("http://localhost:5000/api/report/check", {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (!res.ok) {
//         performActualLogout();
//         return;
//       }

//       const data = await res.json();

  
//   if (data.hasSubmittedReport === true) {
//         performActualLogout();
//       } else {
//         toast.error("Logout Failed: Please submit your Daily Report first!", {
//           duration: 5000,
//           style: { border: '1px solid #D4AF37', padding: '16px', color: '#333' },
//         });
//       }
//     } catch (err) {
//       console.error("Logout verification error:", err);
//       performActualLogout();
//     }
//   };

//   const performActualLogout = () => {
//     setUser(null);
//     setToken(null);
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//     localStorage.removeItem("loginTime");
//     toast.success("Logged out successfully");
//     window.location.href = "/login";
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, login, logout, setUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);

// AuthContext.jsx
// AuthContext.jsx

import React, { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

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

  // ======================
  // SALES LEADS APIs
  // ======================

  const getSalesLeads = async () => {
    try {
      const savedToken = localStorage.getItem("token");

      const url =
        user?.role === "HR" || user?.role === "admin"
          ? "/api/lead/order-confirmed-all"
          : "/api/lead/my-leads";

      const res = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${savedToken}`,
        },
      });

      return res.data;
    } catch (error) {
      console.log(error);
      return [];
    }
  };

  const deleteLead = async (id) => {
    try {
      const savedToken = localStorage.getItem("token");

      await axios.delete(`/api/lead/${id}`, {
        headers: {
          Authorization: `Bearer ${savedToken}`,
        },
      });

      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  };

  const logout = async () => {
    if (user?.role === "admin" || user?.role === "HR") {
      performActualLogout();
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/report/check", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        performActualLogout();
        return;
      }

      const data = await res.json();

      if (data.hasSubmittedReport === true) {
        performActualLogout();
      } else {
        toast.error("Logout Failed: Please submit your Daily Report first!", {
          duration: 5000,
          style: {
            border: "1px solid #D4AF37",
            padding: "16px",
            color: "#333",
          },
        });
      }
    } catch (err) {
      console.error("Logout verification error:", err);
      performActualLogout();
    }
  };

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
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        setUser,

        getSalesLeads,
        deleteLead,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
