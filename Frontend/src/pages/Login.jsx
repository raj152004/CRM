// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";


// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const { login } = useAuth();
//   const navigate = useNavigate();
  

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       alert("Please fill all fields.");
//       return;
//     }

//     const success = await login(email, password);

//     if (success) {
//       setTimeout(() => {
//     const role = JSON.parse(localStorage.getItem("user"))?.role;
    
//     navigate("/dashboard");
//   }, 100);
//     }
//   };

//   return (
//     <div className="login-wrapper">
//       <form className="login-form" onSubmit={handleSubmit}>
//         <h2>CRM Login</h2>

//         <label>Email</label>
//         <input
//           type="email"
//           placeholder="admin@example.com"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <label>Password</label>
//         <input
//           type="password"
//           placeholder="••••••••"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// };

// export default Login;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// // Added FaLock and FaUser for input icons, but can remove if you don't want extra dependencies
// import { FaUser, FaLock } from "react-icons/fa";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       alert("Please fill all fields.");
//       return;
//     }

//     const success = await login(email, password);

//     if (success) {
//       setTimeout(() => {
//         const role = JSON.parse(localStorage.getItem("user"))?.role;
//         // Navigation remains the same
//         navigate("/dashboard");
//       }, 100);
//     }
//   };

//   // Theme Constants
//   const smokeWhite = "bg-[#F5F5F5]";
//   const metallicGoldText = "text-[#D4AF37]";
//   const goldBg = "bg-[#D4AF37]";
//   const goldBorder = "border-[#D4AF37]";

//   return (
//     // Wraps everything, using the Smoke White background
//     <div className={`min-h-screen ${smokeWhite} flex items-center justify-center p-4`}>
//       {/* Main Card: 
//         - Max width ensures it doesn't get too big on desktop
//         - grid-cols-1 md:grid-cols-2 makes it two columns on larger devices, one column on mobile.
//       */}
//       <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
//         {/* --- LEFT COLUMN: GOLD SECTION --- */}
//         {/* We hide this on mobile to keep the focus on the form */}
//         <div className={`hidden md:flex flex-col items-center justify-center ${goldBg} p-12 text-center`}>
//           <div className="w-16 h-1 w border-4 border-white mb-6"></div>
//           <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-4">
//             Executive CRM
//           </h1>
//           <p className="text-white/80 font-medium tracking-wide">
//             Access your premium customer management dashboard. Seamlessly manage leads, track performance, and grow your business.
//           </p>
//           <div className="w-16 h-1 w border-4 border-white mt-8"></div>
//         </div>

//         {/* --- RIGHT COLUMN: FORM SECTION --- */}
//         <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div className="mb-10 text-center md:text-left">
//               {/* Gold Title */}
//               <h2 className={`text-3xl font-extrabold ${metallicGoldText} uppercase tracking-tight`}>
//                 Portal Login
//               </h2>
//               <p className="text-gray-500 text-sm mt-1">Enter your credentials below</p>
//             </div>

//             {/* EMAIL INPUT */}
//             <div className="space-y-2">
//               <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">
//                 Email Address
//               </label>
//               <div className="relative group">
//                 <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#D4AF37]">
//                   <FaUser />
//                 </span>
//                 <input
//                   type="email"
//                   placeholder="admin@example.com"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                   // Proper Black Input Style
//                   className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] text-black font-semibold transition-all placeholder:text-gray-300"
//                 />
//               </div>
//             </div>

//             {/* PASSWORD INPUT */}
//             <div className="space-y-2">
//               <label className="text-xs font-bold text-gray-700 uppercase tracking-widest">
//                 Password
//               </label>
//               <div className="relative group">
//                 <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#D4AF37]">
//                   <FaLock />
//                 </span>
//                 <input
//                   type="password"
//                   placeholder="••••••••"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                   // Proper Black Input Style
//                   className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] text-black font-semibold transition-all placeholder:text-gray-300"
//                 />
//               </div>
//             </div>

//             {/* SUBMIT BUTTON */}
//             <div className="pt-6">
//               <button
//                 type="submit"
//                 className={`w-full ${goldBg} hover:bg-[#AA8C2C] text-white font-bold py-4 rounded-xl shadow-lg transform active:scale-95 transition-all uppercase tracking-widest text-sm`}
//               >
//                 Sign In
//               </button>
//             </div>

//             <div className="text-center pt-4">
//               <p className="text-xs text-gray-400">
//                 Premium CRM Portal v1.0 | Authorized Personnel Only
//               </p>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
// Added FaEye and FaEyeSlash for password visibility toggle
import { FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // Password visibility state
  const [rememberMe, setRememberMe] = useState(false); // Remember me state
  const { login } = useAuth();
  const navigate = useNavigate();

  // Load remembered email on mount
  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields.");
      return;
    }

    // Remember Me Logic
    if (rememberMe) {
      localStorage.setItem("rememberedEmail", email);
    } else {
      localStorage.removeItem("rememberedEmail");
    }

    const success = await login(email, password);

    if (success) {
      setTimeout(() => {
        navigate("/dashboard");
      }, 100);
    }
  };

  // Theme Constants
  const smokeWhite = "bg-[#F5F5F5]";
  const metallicGoldText = "text-[#D4AF37]";
  const goldBg = "bg-[#D4AF37]";

  return (
    <div className={`min-h-screen ${smokeWhite} flex items-center justify-center p-4`}>
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* LEFT COLUMN: GOLD SECTION */}
        <div className={`hidden md:flex flex-col items-center justify-center ${goldBg} p-12 text-center`}>
          <div className="w-16 h-1 border-4 border-white mb-6"></div>
          <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-4">
            Executive CRM
          </h1>
          <p className="text-white/80 font-medium tracking-wide">
            Access your premium customer management dashboard. Seamlessly manage leads, track performance, and grow your business.
          </p>
          <div className="w-16 h-1 border-4 border-white mt-8"></div>
        </div>

        {/* RIGHT COLUMN: FORM SECTION */}
        <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="mb-8 text-center md:text-left">
              <h2 className={`text-3xl font-extrabold ${metallicGoldText} uppercase tracking-tight`}>
                Portal Login
              </h2>
              <p className="text-gray-500 text-sm mt-1">Enter your credentials below</p>
            </div>

            {/* EMAIL INPUT */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                Email Address
              </label>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#D4AF37] transition-colors">
                  <FaUser size={14}/>
                </span>
                <input
                  type="email"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-11 pr-4 py-3 border-2 border-gray-100 rounded-xl outline-none focus:border-[#D4AF37] text-sm font-semibold transition-all"
                />
              </div>
            </div>

            {/* PASSWORD INPUT WITH EYE TOGGLE */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                Password
              </label>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#D4AF37] transition-colors">
                  <FaLock size={14}/>
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-11 pr-12 py-3 border-2 border-gray-100 rounded-xl outline-none focus:border-[#D4AF37] text-sm font-semibold transition-all"
                />
                {/* EYE ICON BUTTON */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#D4AF37] transition-colors"
                >
                  {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                </button>
              </div>
            </div>

            {/* REMEMBER ME CHECKBOX */}
            <div className="flex items-center justify-between px-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-[#D4AF37] focus:ring-[#D4AF37] accent-[#D4AF37]"
                />
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wide group-hover:text-gray-700 transition-colors">
                  Remember me
                </span>
              </label>
              <a href="#" className="text-[11px] font-bold text-[#D4AF37] uppercase hover:underline">
                Forgot?
              </a>
            </div>

            {/* SUBMIT BUTTON */}
            <div className="pt-4">
              <button
                type="submit"
                className={`w-full ${goldBg} hover:bg-[#AA8C2C] text-white font-black py-4 rounded-xl shadow-lg transform active:scale-95 transition-all uppercase tracking-[0.2em] text-[10px]`}
              >
                Sign In to Dashboard
              </button>
            </div>

            <div className="text-center pt-4">
              <p className="text-[9px] font-bold text-gray-300 uppercase tracking-[0.2em]">
                Premium CRM Portal v1.0 | Authorized Personnel Only
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;