const cloudinary = require("../config/Cloudinary");
const streamifier = require("streamifier");
const Document = require("../models/DocumentModel");

// 🔥 MULTIPLE FILE UPLOAD (different keys bhi chale)
exports.uploadDocuments = async (req, res) => {
  try {
    // 👇 IMPORTANT: req.files (array OR object both handle)
    let files = [];

    if (Array.isArray(req.files)) {
      files = req.files;
    } else {
      // different keys case (files1, files2...)
      Object.keys(req.files).forEach((key) => {
        files = files.concat(req.files[key]);
      });
    }

    if (!files.length) {
      return res.status(400).json({ msg: "No files uploaded" });
    }

    const uploadedDocs = [];

    for (const file of files) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "crm-docs", resource_type: "auto" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        streamifier.createReadStream(file.buffer).pipe(stream);
      });

      const doc = await Document.create({
        user: req.user.id,
        name: file.originalname,
        fileUrl: result.secure_url,
        public_id: result.public_id,
        fileType: file.mimetype,
        size: (file.size / 1024).toFixed(2) + " KB",
      });

      uploadedDocs.push(doc);
    }

    res.status(200).json({
      msg: "Files uploaded successfully",
      data: uploadedDocs,
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// 👤 USER → MY DOCUMENTS
exports.getMyDocs = async (req, res) => {
  try {
    const docs = await Document.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// 🧑‍💼 HR → ALL DOCUMENTS
exports.getAllDocs = async (req, res) => {
  try {
    if (req.user.role !== "HR") {
      return res.status(403).json({ msg: "Access denied" });
    }

    const docs = await Document.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(docs);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// ⬇️ DOWNLOAD (HR use)
exports.downloadDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);

    if (!doc) return res.status(404).json({ msg: "Not found" });

    res.json({
      downloadUrl: doc.fileUrl,
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// ❌ DELETE (ONLY OWNER)
exports.deleteDoc = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);

    if (!doc) return res.status(404).json({ msg: "Not found" });

    if (doc.user.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not allowed" });
    }

    await cloudinary.uploader.destroy(doc.public_id);
    await doc.deleteOne();

    res.json({ msg: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};