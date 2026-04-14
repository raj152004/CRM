// // middleware/multer.js
// const multer = require("multer");
// const path = require("path");

// // Set storage engine
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/tasks"); // Make sure this folder exists
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + path.extname(file.originalname)); // e.g., 1687981234567.xlsx
//   },
// });

// // File filter (optional: only allow Excel)
// const fileFilter = (req, file, cb) => {
//   const allowedTypes = [
//     "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//     "application/vnd.ms-excel",
//   ];
//   if (allowedTypes.includes(file.mimetype)) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only Excel files are allowed"), false);
//   }
// };

// const upload = multer({ storage, fileFilter });

// module.exports = upload;
const multer = require("multer");
const path = require("path");
const fs = require("fs"); // 🔥 NAYA: File System (Folder banane ke liye)

// ✅ 1. Check karo folder hai ya nahi, agar nahi hai toh khud bana lo
const uploadDir = "uploads/tasks";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("📁 Naya Folder Banaya:", uploadDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir); // Ab file yahan safe jayegi
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, `task_${Date.now()}${ext}`);
  },
});

// ✅ 2. FOOLPROOF FILE FILTER (Allows Excel, Word, PDF, CSV)
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", 
    "application/vnd.ms-excel", 
    "text/csv", 
    "application/csv", 
    "application/octet-stream", 
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
    "application/msword", // .doc
    "application/pdf", // .pdf
    "text/plain" // .txt
  ];

  const ext = path.extname(file.originalname).toLowerCase();
  const allowedExts = [".xlsx", ".xls", ".csv", ".docx", ".doc", ".pdf", ".txt"];

  if (allowedMimeTypes.includes(file.mimetype) || allowedExts.includes(ext)) {
    cb(null, true);
  } else {
    console.error(`❌ File Blocked! Mimetype: ${file.mimetype}, Ext: ${ext}`);
    cb(new Error("File format not supported!"), false);
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter 
});

module.exports = upload;