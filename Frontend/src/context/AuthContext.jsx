import React, { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast"; 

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

        // 🔥 YAHAN SE AUTO PUNCH-IN HATA DIYA HAI 🔥
        // Ab employee ko explicitly Dashboard par "Punch In" button dabana padega, 
        // jisse Location aur 10:15 wala Time Check perfectly kaam karega!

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

  // ✅ LOGOUT VALIDATION (Ye bilkul perfect hai, isme koi change nahi)
  const logout = async () => {
    // BYPASS: Admin aur HR ko bina check ke logout hone do
    if (user?.role === "admin" || user?.role === "HR") {
      performActualLogout();
      return;
    }

    // CHECK: Sirf Employee ke liye backend verification chalega
    try {
      const res = await fetch("http://localhost:5000/api/report/check", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // API check agar fails (404/500), safely logout the user
      if (!res.ok) {
        performActualLogout();
        return;
      }

      const data = await res.json();

  //     if (data.canLogout) {
  //       performActualLogout();
  //     } else {
  //       toast.error(data.message || "Complete your tasks before leaving!", {
  //         duration: 5000,
  //         style: { border: '1px solid #D4AF37', padding: '16px', color: '#333' },
  //       });
  //     }
  //   } catch (err) {
  //     console.error("Logout verification error:", err);
  //     // Connection error hone par bhi logout kar do
  //     performActualLogout();
  //   }
  // };
  if (data.hasSubmittedReport === true) {
        // Report jama ho gayi hai, aaram se logout kar do
        performActualLogout();
      } else {
        // Report bachi hui hai, usko roko!
        toast.error("Logout Failed: Please submit your Daily Report first!", {
          duration: 5000,
          style: { border: '1px solid #D4AF37', padding: '16px', color: '#333' },
        });
      }
    } catch (err) {
      console.error("Logout verification error:", err);
      // Connection error aane par safely logout kar do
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
    <AuthContext.Provider value={{ user, token, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);