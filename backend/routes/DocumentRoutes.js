const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

const {
  uploadDocuments,
  getMyDocs,
  getAllDocs,
  deleteDoc,
  downloadDocument
} = require("../controllers/DocumentCtrl");

// ✅ MULTIPLE FILE (same key OR different keys)
router.post("/upload", auth, upload.any(), uploadDocuments);

router.get("/my-docs", auth, getMyDocs);
router.get("/all", auth, getAllDocs);

router.get("/download/:id", auth, downloadDocument);

router.delete("/delete/:id", auth, deleteDoc);

module.exports = router;