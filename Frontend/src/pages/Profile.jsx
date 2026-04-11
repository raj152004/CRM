// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";
// import { toast } from "react-hot-toast";

// const Profile = () => {
//   const { token, user, setUser } = useAuth();

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     department: "",
//     phone: "",
//     oldPassword: "",
//     password: "",
//   });

//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/profile/", {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         const { name = "", email = "", phone = "", role = "", department = "", profileImageUrl = null } = res.data;
//         setForm((prev) => ({
//           ...prev,
//           name,
//           email,
//           phone,
//           role,
//           department,
//           profileImageUrl, // This field would come from your backend
//         }));
//       } catch (err) {
//         toast.error("Failed to load profile");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     if (token) fetchProfile();
//   }, [token]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const { name, phone, oldPassword, password } = form;

//     if (!oldPassword) {
//       toast.error("Please enter your current password to confirm changes");
//       return;
//     }

//     try {
//       const res = await axios.put(
//         "http://localhost:5000/api/profile/",
//         { name, phone, oldPassword, password: password || undefined },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       toast.success(res.data.msg);
//       setUser(res.data.user);
//       localStorage.setItem("user", JSON.stringify(res.data.user));

//       setForm((prev) => ({
//         ...prev,
//         oldPassword: "",
//         password: "",
//       }));
//     } catch (err) {
//       toast.error(err.response?.data?.msg || "Update failed");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#F5F5F5] py-6 sm:py-10 px-4 sm:px-6 lg:px-8 font-sans text-[#333333] transition-all duration-500">
//       <div className="max-w-5xl mx-auto">
//         <h2 className="text-3xl sm:text-4xl font-black text-center mb-8 tracking-tight text-[#333333]">
//           My <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] to-[#D4AF37]">Profile</span>
//         </h2>
        
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          
//           {/* LEFT - USER INFO */}
//           <div className="md:col-span-5 h-full">
//             <div className="bg-white rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden h-full flex flex-col relative transition-all duration-300 hover:shadow-[0_8px_30px_rgb(212,175,55,0.08)]">
//               <div className="h-1.5 w-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B]"></div>
              
//               <div className="p-6 sm:p-8 flex-1 flex flex-col relative">
//                 {/* Decorative background element */}
//                 <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-bl from-[#D4AF37]/5 to-transparent rounded-bl-full pointer-events-none"></div>

//                 <div className="text-center mb-6 sm:mb-8 relative z-10 flex-col items-center">
//                   {/* Profile Picture Placeholder */}
//                   <div className="w-20 sm:w-24 h-20 sm:h-24 mx-auto bg-gray-50 rounded-full border border-gray-100 flex items-center justify-center text-3xl font-black text-[#D4AF37] shadow-sm mb-4 group relative overflow-hidden">
//                     {form.profileImageUrl ? (
//                         <img 
//                           src={form.profileImageUrl} 
//                           alt="Profile picture" 
//                           className="w-full h-full object-cover rounded-full"
//                         />
//                     ) : (
//                         <span className="text-gray-300">
//                             {user?.name?.charAt(0).toUpperCase() || "U"}
//                         </span>
//                     )}
//                   </div>
//                   <h5 className="text-lg sm:text-xl font-bold text-[#333333] uppercase tracking-wide">
//                     {user?.name || "N/A"}
//                   </h5>
//                   <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1">Current Information</p>
//                 </div>
                
//                 <div className="space-y-5 sm:space-y-6 relative z-10">
//                   {[
//                     { label: "Role", value: !user?.department ? "Admin" : user?.role },
//                     { label: "Department", value: !user?.department ? "Admin" : user?.department },
//                     { label: "Email", value: user?.email, truncate: true },
//                     { label: "Phone", value: user?.phone || "Update Your No." }
//                   ].map((item, index, arr) => (
//                     <div key={item.label} className={`flex flex-col sm:flex-row sm:justify-between sm:items-center ${index === arr.length - 1 ? '' : 'border-b border-gray-50 pb-2 sm:pb-2'}`}>
//                       <label className="text-[10px] sm:text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 sm:mb-0">{item.label}</label>
//                       <div className={`text-sm font-semibold text-[#333333] ${item.truncate ? 'truncate max-w-full sm:max-w-[150px]' : ''}`}>
//                         {item.value || "N/A"}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT - EDIT FORM */}
//           <div className="md:col-span-7 h-full">
//             <div className="bg-white rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-5 sm:p-8 relative overflow-hidden group h-full">
              
//               <h5 className="text-xl sm:text-2xl font-bold text-[#333333] mb-5 sm:mb-6 flex items-center gap-3">
//                   Update Settings
//                   <span className="h-[1.5px] flex-1 bg-gradient-to-r from-gray-100 to-transparent"></span>
//               </h5>
              
//               <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4 relative z-10 flex flex-col h-full">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
//                   {[
//                     { name: "name", label: "Name", type: "text", placeholder: "Enter Your Name", value: form.name },
//                     { name: "phone", label: "Phone", type: "number", placeholder: "Enter Your Mobile", value: form.phone },
//                     { name: "department", label: "Department", type: "text", value: form.department, disabled: true },
//                     { name: "email", label: "Email", type: "email", value: form.email, disabled: true }
//                   ].map(input => (
//                     <div key={input.name} className="space-y-1 col-span-1">
//                       <label className="text-[10px] sm:text-[11px] font-bold text-gray-500 uppercase tracking-widest pl-1">
//                           {input.label}
//                       </label>
//                       <input
//                         name={input.name}
//                         type={input.type}
//                         // Text color set to Black (#000000)
//                         className={`w-full ${input.disabled ? 'bg-gray-50 text-gray-400 cursor-not-allowed border border-gray-100' : 'bg-[#F9FAFB] text-black font-semibold border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 placeholder:text-gray-400 focus:shadow-sm'} rounded-xl px-4 py-2.5 sm:py-3 text-sm outline-none transition-all shadow-sm`}
//                         value={input.value}
//                         onChange={input.disabled ? null : handleChange}
//                         placeholder={input.placeholder}
//                         disabled={input.disabled}
//                       />
//                     </div>
//                   ))}
//                 </div>

//                 <div className="border-t border-gray-100 pt-4 mt-2 space-y-3.5 sm:space-y-4">
//                   <div className="space-y-1 relative">
//                     <label className="text-[10px] sm:text-[11px] font-bold text-gray-500 uppercase tracking-widest pl-1 flex items-center gap-1">
//                       Current Password <span className="text-red-500 text-lg leading-none">*</span>
//                     </label>
//                     <input
//                       name="oldPassword"
//                       type="password"
//                       className="w-full bg-[#F9FAFB] text-black font-semibold border border-gray-200 rounded-xl px-4 py-2.5 sm:py-3 text-sm focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all shadow-sm placeholder:text-gray-400"
//                       value={form.oldPassword}
//                       onChange={handleChange}
//                       placeholder="Required to confirm"
//                       required
//                     />
//                   </div>

//                   <div className="space-y-1 relative">
//                     <label className="text-[10px] sm:text-[11px] font-bold text-gray-500 uppercase tracking-widest pl-1 flex items-center gap-1">
//                       New Password
//                     </label>
//                     <input
//                       name="password"
//                       type="password"
//                       className="w-full bg-[#F9FAFB] text-black font-semibold border border-gray-200 rounded-xl px-4 py-2.5 sm:py-3 text-sm focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all shadow-sm placeholder:text-gray-400"
//                       value={form.password}
//                       onChange={handleChange}
//                       placeholder="Leave blank to keep current"
//                     />
//                   </div>
//                 </div>

//                 <div className="pt-3">
//                   <button 
//                     type="submit" 
//                     disabled={isLoading}
//                     className="w-full bg-gradient-to-r from-[#B8860B] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#B8860B] text-white font-black text-xs py-3.5 rounded-xl uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.3)] hover:shadow-[0_6px_20px_rgba(212,175,55,0.4)] hover:-translate-y-0.5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
//                   >
//                     SAVE
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
          
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";

const Profile = () => {
  const { token, user, setUser } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    phone: "",
    dob: "", // Added for Birthday Logic
    oldPassword: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/profile/", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Backend se dob fetch kar rahe hain
        const { name = "", email = "", phone = "", role = "", department = "", dob = "", profileImageUrl = null } = res.data;
        
        setForm((prev) => ({
          ...prev,
          name,
          email,
          phone,
          role,
          department,
          // Agar date ISO format mein hai (2005-04-14T00:00:00.000Z), toh sirf YYYY-MM-DD nikalenge calendar ke liye
          dob: dob ? dob.split('T')[0] : "", 
          profileImageUrl,
        }));
      } catch (err) {
        toast.error("Failed to load profile");
      } finally {
        setIsLoading(false);
      }
    };

    if (token) fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, phone, dob, oldPassword, password } = form;

    if (!oldPassword) {
      toast.error("Please enter your current password to confirm changes");
      return;
    }

    try {
      const res = await axios.put(
        "http://localhost:5000/api/profile/",
        { 
          name, 
          phone, 
          dob, // Sending DOB to backend for birthday logic
          oldPassword, 
          password: password || undefined 
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success(res.data.msg);
      setUser(res.data.user);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setForm((prev) => ({
        ...prev,
        oldPassword: "",
        password: "",
      }));
    } catch (err) {
      toast.error(err.response?.data?.msg || "Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] py-6 sm:py-10 px-4 sm:px-6 lg:px-8 font-sans text-[#333333] transition-all duration-500">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-black text-center mb-8 tracking-tight text-[#333333]">
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] to-[#D4AF37]">Profile</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          
          {/* LEFT - USER INFO */}
          <div className="md:col-span-5 h-full">
            <div className="bg-white rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden h-full flex flex-col relative transition-all duration-300 hover:shadow-[0_8px_30px_rgb(212,175,55,0.08)]">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B]"></div>
              
              <div className="p-6 sm:p-8 flex-1 flex flex-col relative">
                <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-bl from-[#D4AF37]/5 to-transparent rounded-bl-full pointer-events-none"></div>

                <div className="text-center mb-6 sm:mb-8 relative z-10 flex-col items-center">
                  <div className="w-20 sm:w-24 h-20 sm:h-24 mx-auto bg-gray-50 rounded-full border border-gray-100 flex items-center justify-center text-3xl font-black text-[#D4AF37] shadow-sm mb-4 group relative overflow-hidden">
                    {form.profileImageUrl ? (
                        <img 
                          src={form.profileImageUrl} 
                          alt="Profile picture" 
                          className="w-full h-full object-cover rounded-full"
                        />
                    ) : (
                        <span className="text-gray-300">
                            {user?.name?.charAt(0).toUpperCase() || "U"}
                        </span>
                    )}
                  </div>
                  <h5 className="text-lg sm:text-xl font-bold text-[#333333] uppercase tracking-wide">
                    {user?.name || "N/A"}
                  </h5>
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1">Current Information</p>
                </div>
                
                <div className="space-y-5 sm:space-y-6 relative z-10">
                  {[
                    { label: "Role", value: !user?.department ? "Admin" : user?.role },
                    { label: "Department", value: !user?.department ? "Admin" : user?.department },
                    { label: "Email", value: user?.email, truncate: true },
                    { label: "Phone", value: user?.phone || "Update Your No." },
                    { label: "Birth Date", value: form.dob || "Not Set" } // Shown in summary
                  ].map((item, index, arr) => (
                    <div key={item.label} className={`flex flex-col sm:flex-row sm:justify-between sm:items-center ${index === arr.length - 1 ? '' : 'border-b border-gray-50 pb-2 sm:pb-2'}`}>
                      <label className="text-[10px] sm:text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 sm:mb-0">{item.label}</label>
                      <div className={`text-sm font-semibold text-[#333333] ${item.truncate ? 'truncate max-w-full sm:max-w-[150px]' : ''}`}>
                        {item.value || "N/A"}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT - EDIT FORM */}
          <div className="md:col-span-7 h-full">
            <div className="bg-white rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-5 sm:p-8 relative overflow-hidden group h-full">
              
              <h5 className="text-xl sm:text-2xl font-bold text-[#333333] mb-5 sm:mb-6 flex items-center gap-3">
                  Update Settings
                  <span className="h-[1.5px] flex-1 bg-gradient-to-r from-gray-100 to-transparent"></span>
              </h5>
              
              <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4 relative z-10 flex flex-col h-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  {[
                    { name: "name", label: "Name", type: "text", placeholder: "Enter Your Name", value: form.name },
                    { name: "phone", label: "Phone", type: "number", placeholder: "Enter Your Mobile", value: form.phone },
                    { name: "dob", label: "Date of Birth", type: "date", value: form.dob }, // DOB input added here
                    { name: "department", label: "Department", type: "text", value: form.department, disabled: true },
                    { name: "email", label: "Email", type: "email", value: form.email, disabled: true }
                  ].map(input => (
                    <div key={input.name} className="space-y-1 col-span-1">
                      <label className="text-[10px] sm:text-[11px] font-bold text-gray-500 uppercase tracking-widest pl-1">
                          {input.label}
                      </label>
                      <input
                        name={input.name}
                        type={input.type}
                        className={`w-full ${input.disabled ? 'bg-gray-50 text-gray-400 cursor-not-allowed border border-gray-100' : 'bg-[#F9FAFB] text-black font-semibold border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 placeholder:text-gray-400 focus:shadow-sm'} rounded-xl px-4 py-2.5 sm:py-3 text-sm outline-none transition-all shadow-sm`}
                        value={input.value}
                        onChange={input.disabled ? null : handleChange}
                        placeholder={input.placeholder}
                        disabled={input.disabled}
                      />
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-4 mt-2 space-y-3.5 sm:space-y-4">
                  <div className="space-y-1 relative">
                    <label className="text-[10px] sm:text-[11px] font-bold text-gray-500 uppercase tracking-widest pl-1 flex items-center gap-1">
                      Current Password <span className="text-red-500 text-lg leading-none">*</span>
                    </label>
                    <input
                      name="oldPassword"
                      type="password"
                      className="w-full bg-[#F9FAFB] text-black font-semibold border border-gray-200 rounded-xl px-4 py-2.5 sm:py-3 text-sm focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all shadow-sm placeholder:text-gray-400"
                      value={form.oldPassword}
                      onChange={handleChange}
                      placeholder="Required to confirm"
                      required
                    />
                  </div>

                  <div className="space-y-1 relative">
                    <label className="text-[10px] sm:text-[11px] font-bold text-gray-500 uppercase tracking-widest pl-1 flex items-center gap-1">
                      New Password
                    </label>
                    <input
                      name="password"
                      type="password"
                      className="w-full bg-[#F9FAFB] text-black font-semibold border border-gray-200 rounded-xl px-4 py-2.5 sm:py-3 text-sm focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all shadow-sm placeholder:text-gray-400"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Leave blank to keep current"
                    />
                  </div>
                </div>

                <div className="pt-3">
                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-[#B8860B] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#B8860B] text-white font-black text-xs py-3.5 rounded-xl uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.3)] hover:shadow-[0_6px_20px_rgba(212,175,55,0.4)] hover:-translate-y-0.5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    SAVE
                  </button>
                </div>
              </form>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Profile;