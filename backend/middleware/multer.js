const multer = require("multer");
const path = require("path");
const fs = require("fs"); 

const uploadDir = "uploads/tasks";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("📁 Naya Folder Banaya:", uploadDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir); 
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, `task_${Date.now()}${ext}`);
  },
});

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
    console.error(` File Blocked! Mimetype: ${file.mimetype}, Ext: ${ext}`);
    cb(new Error("File format not supported!"), false);
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter 
});

module.exports = upload;