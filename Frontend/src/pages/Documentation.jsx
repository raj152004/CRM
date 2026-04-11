// import React, { useState, useEffect } from "react";
// import { FaFolderOpen, FaUpload, FaFilePdf, FaDownload, FaTrash, FaFileImage, FaSpinner } from "react-icons/fa";
// import { toast } from "react-hot-toast"; 
// import axios from "axios";

// const Documentation = () => {
//   const [files, setFiles] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [uploading, setUploading] = useState(false);

//   const token = localStorage.getItem("token");

//   // --- 1. FETCH LIVE DATA ---
//   const fetchDocuments = async () => {
//     try {
//       setLoading(true);
//       // Ensure this endpoint exists in your backend
//       const res = await axios.get("http://localhost:5000/api/documents/my-docs", {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setFiles(res.data);
//     } catch (err) {
//       console.error("Failed to fetch documents", err);
//       setFiles([]); // Keep empty if fetch fails
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDocuments();
//   }, []);

//   // --- 2. LIVE UPLOAD HANDLER ---
//   const handleFileUpload = async (e) => {
//     const uploadedFile = e.target.files[0];
//     if (!uploadedFile) return;

//     // Size limit check (5MB = 5 * 1024 * 1024 bytes)
//     if (uploadedFile.size > 5242880) {
//       toast.error("File size exceeds 5MB limit!");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", uploadedFile);

//     try {
//       setUploading(true);
//       // Ensure this endpoint exists in your backend
//       await axios.post("http://localhost:5000/api/documents/upload", formData, {
//         headers: { 
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "multipart/form-data"
//         }
//       });
      
//       toast.success("Document secured in Vault!");
//       fetchDocuments(); // Refresh list from backend after upload
//     } catch (err) {
//       toast.error(err.response?.data?.msg || "Upload failed. Try again.");
//     } finally {
//       setUploading(false);
//       e.target.value = null; // Reset input
//     }
//   };

//   // --- 3. LIVE DELETE HANDLER ---
//   const handleDelete = async (id) => {
//     const confirmDelete = window.confirm("Are you sure you want to permanently delete this document?");
//     if (!confirmDelete) return;

//     try {
//       // Ensure this endpoint exists in your backend
//       await axios.delete(`http://localhost:5000/api/documents/delete/${id}`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       toast.success("Document removed from Vault!");
      
//       // Update UI immediately without refreshing
//       setFiles((prevFiles) => prevFiles.filter(file => file._id !== id && file.id !== id));
//     } catch (err) {
//       toast.error("Failed to delete document.");
//     }
//   };

//   // --- 4. LIVE DOWNLOAD HANDLER ---
//   const handleDownload = (file) => {
//     // Assuming backend returns a fileURL string or you fetch the buffer
//     if (file.fileUrl) {
//       // If it's a direct link to S3 or static folder
//       window.open(file.fileUrl, "_blank");
//     } else {
//       toast.error("Download link not available");
//     }
//   };

//   if (loading) {
//     return <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center font-black text-[#D4AF37] animate-pulse text-xs uppercase tracking-widest">Unlocking Vault...</div>;
//   }

//   return (
//     <div className="min-h-screen bg-[#F5F5F5] p-4 sm:p-6 lg:p-8 font-sans">
//       {/* HEADER */}
//       <div className="mb-8 border-b border-[#D4AF37]/30 pb-4">
//         <h2 className="text-2xl sm:text-3xl font-black italic tracking-tight text-gray-800 uppercase">
//           Secure <span className="text-[#D4AF37]">Vault</span>
//         </h2>
//         <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">Official Documentation</p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
        
//         {/* UPLOAD BOX */}
//         <div className="lg:col-span-5 bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center h-fit w-full relative overflow-hidden">
//           {uploading && (
//             <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
//               <FaSpinner className="animate-spin text-[#D4AF37] text-3xl mb-2" />
//               <p className="text-[10px] font-black uppercase tracking-widest text-[#B8860B]">Encrypting...</p>
//             </div>
//           )}
          
//           <div className="w-16 h-16 bg-[#FDFBF5] rounded-full flex items-center justify-center text-[#D4AF37] mb-4 border border-[#D4AF37]/30 shadow-inner">
//             <FaUpload size={24} />
//           </div>
//           <h3 className="text-sm font-black text-gray-800 uppercase mb-2">Upload Document</h3>
//           <p className="text-[10px] text-gray-400 font-medium mb-6 px-4">PDF, JPG or PNG. Max size 5MB.</p>
          
//           <input 
//             type="file" 
//             id="file-upload" 
//             className="hidden" 
//             accept=".pdf, .jpg, .jpeg, .png"
//             onChange={handleFileUpload} 
//           />
//           <label 
//             htmlFor="file-upload" 
//             className="bg-black text-[#D4AF37] px-6 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest cursor-pointer hover:bg-gray-800 transition-all shadow-lg active:scale-95 w-full block text-center"
//           >
//             Select & Upload
//           </label>
//         </div>

//         {/* UPLOADED FILES LIST */}
//         <div className="lg:col-span-7 bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
//           <h3 className="text-xs font-black uppercase text-gray-400 flex items-center gap-2 mb-6">
//             <FaFolderOpen className="text-[#D4AF37]" /> Uploaded Records
//           </h3>
          
//           <div className="space-y-3">
//             {files.length > 0 ? (
//               files.map(file => (
//                 <div key={file._id || file.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-[#D4AF37]/50 transition-all group gap-4 sm:gap-0">
                  
//                   <div className="flex items-center gap-4 w-full sm:w-auto overflow-hidden">
//                     <div className="flex-shrink-0">
//                       {file.type === "img" || file.name.match(/\.(jpg|jpeg|png)$/i) ? (
//                         <FaFileImage className="text-blue-500 text-2xl" />
//                       ) : (
//                         <FaFilePdf className="text-red-500 text-2xl" />
//                       )}
//                     </div>
//                     <div className="min-w-0">
//                       <h4 className="text-xs font-bold text-gray-800 truncate max-w-[200px] sm:max-w-xs">{file.name}</h4>
//                       <p className="text-[9px] font-black text-gray-400 uppercase">{file.size} • {new Date(file.createdAt || file.date).toLocaleDateString()}</p>
//                     </div>
//                   </div>

//                   <div className="flex gap-2 w-full sm:w-auto justify-end">
//                     <button 
//                       onClick={() => handleDownload(file)}
//                       className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all shadow-sm flex-shrink-0"
//                     >
//                       <FaDownload size={12} />
//                     </button>
//                     <button 
//                       onClick={() => handleDelete(file._id || file.id)}
//                       className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm flex-shrink-0"
//                     >
//                       <FaTrash size={12} />
//                     </button>
//                   </div>

//                 </div>
//               ))
//             ) : (
//               <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
//                 <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest">Vault is Empty</p>
//               </div>
//             )}
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Documentation;

import React, { useState, useEffect } from "react";
import { FaFolderOpen, FaUpload, FaFilePdf, FaDownload, FaTrash, FaFileImage, FaSpinner } from "react-icons/fa";
import { toast } from "react-hot-toast"; 
import axios from "axios";

const Documentation = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const token = localStorage.getItem("token");

  // --- 1. FETCH LIVE DATA ---
  const fetchDocuments = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/documents/my-docs", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFiles(res.data || []);
    } catch (err) {
      console.error("Failed to fetch documents", err);
      setFiles([]); // Keep empty if fetch fails
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, [token]);

  // --- 2. LIVE UPLOAD HANDLER (100% Backend Ready) ---
  const handleFileUpload = async (e) => {
    const uploadedFile = e.target.files[0];
    
    // Agar user cancel kar de file picker toh wapas aa jao
    if (!uploadedFile) return;

    // Size limit check (5MB = 5 * 1024 * 1024 bytes)
    if (uploadedFile.size > 5242880) {
      toast.error("File size exceeds 5MB limit!");
      e.target.value = null; // Input reset
      return;
    }

    // Multer (Backend) ke liye FormData banana zaroori hai
    const formData = new FormData();
    formData.append("file", uploadedFile); // 'file' name backend multer field se match hona chahiye

    try {
      setUploading(true);
      
      await axios.post("http://localhost:5000/api/documents/upload", formData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          // Ye header zaroori hai file bhejne ke liye
          "Content-Type": "multipart/form-data" 
        }
      });
      
      toast.success("Document secured in Vault!");
      await fetchDocuments(); // Upload hone ke baad list turant refresh hogi
      
    } catch (err) {
      console.error("Upload Error:", err);
      toast.error(err.response?.data?.msg || "Upload failed. Try again.");
    } finally {
      setUploading(false);
      e.target.value = null; // Agli baar same file select karne ke liye input clear karna zaroori hai
    }
  };

  // --- 3. LIVE DELETE HANDLER ---
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to permanently delete this document?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/documents/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Document removed from Vault!");
      
      // Update UI immediately without waiting for full refresh
      setFiles((prevFiles) => prevFiles.filter(file => file._id !== id && file.id !== id));
    } catch (err) {
      toast.error("Failed to delete document.");
    }
  };

  // --- 4. LIVE DOWNLOAD HANDLER ---
  const handleDownload = (file) => {
    // Backend se aane wale fileUrl se download hoga
    if (file.fileUrl) {
      window.open(file.fileUrl, "_blank");
    } else {
      toast.error("Download link not available or corrupted");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center font-black text-[#D4AF37] animate-pulse text-xs uppercase tracking-widest">
        Unlocking Vault...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-4 sm:p-6 lg:p-8 font-sans">
      {/* HEADER */}
      <div className="mb-8 border-b border-[#D4AF37]/30 pb-4">
        <h2 className="text-2xl sm:text-3xl font-black italic tracking-tight text-gray-800 uppercase">
          Secure <span className="text-[#D4AF37]">Vault</span>
        </h2>
        <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">Official Documentation</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
        
        {/* UPLOAD BOX */}
        <div className="lg:col-span-5 bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center h-fit w-full relative overflow-hidden">
          {uploading && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
              <FaSpinner className="animate-spin text-[#D4AF37] text-3xl mb-2" />
              <p className="text-[10px] font-black uppercase tracking-widest text-[#B8860B]">Encrypting...</p>
            </div>
          )}
          
          <div className="w-16 h-16 bg-[#FDFBF5] rounded-full flex items-center justify-center text-[#D4AF37] mb-4 border border-[#D4AF37]/30 shadow-inner">
            <FaUpload size={24} />
          </div>
          <h3 className="text-sm font-black text-gray-800 uppercase mb-2">Upload Document</h3>
          <p className="text-[10px] text-gray-400 font-medium mb-6 px-4">PDF, JPG or PNG. Max size 5MB.</p>
          
          <input 
            type="file" 
            id="file-upload" 
            className="hidden" 
            accept=".pdf, .jpg, .jpeg, .png"
            onChange={handleFileUpload} 
          />
          <label 
            htmlFor="file-upload" 
            className="bg-black text-[#D4AF37] px-6 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest cursor-pointer hover:bg-gray-800 transition-all shadow-lg active:scale-95 w-full block text-center"
          >
            Select & Upload
          </label>
        </div>

        {/* UPLOADED FILES LIST */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
          <h3 className="text-xs font-black uppercase text-gray-400 flex items-center gap-2 mb-6">
            <FaFolderOpen className="text-[#D4AF37]" /> Uploaded Records
          </h3>
          
          <div className="space-y-3">
            {files.length > 0 ? (
              files.map(file => (
                <div key={file._id || file.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-[#D4AF37]/50 transition-all group gap-4 sm:gap-0">
                  
                  <div className="flex items-center gap-4 w-full sm:w-auto overflow-hidden">
                    <div className="flex-shrink-0">
                      {file.type === "img" || (file.name && file.name.match(/\.(jpg|jpeg|png)$/i)) ? (
                        <FaFileImage className="text-blue-500 text-2xl" />
                      ) : (
                        <FaFilePdf className="text-red-500 text-2xl" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-gray-800 truncate max-w-[200px] sm:max-w-xs">
                        {file.name || "Document"}
                      </h4>
                      <p className="text-[9px] font-black text-gray-400 uppercase">
                        {file.size ? `${file.size}` : "Unknown Size"} • {file.createdAt || file.date ? new Date(file.createdAt || file.date).toLocaleDateString() : "Just Now"}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 w-full sm:w-auto justify-end">
                    <button 
                      onClick={() => handleDownload(file)}
                      className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all shadow-sm flex-shrink-0"
                      title="Download"
                    >
                      <FaDownload size={12} />
                    </button>
                    <button 
                      onClick={() => handleDelete(file._id || file.id)}
                      className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm flex-shrink-0"
                      title="Delete"
                    >
                      <FaTrash size={12} />
                    </button>
                  </div>

                </div>
              ))
            ) : (
              <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
                <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest">Vault is Empty</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Documentation;