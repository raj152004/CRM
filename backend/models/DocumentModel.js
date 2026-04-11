const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
    },
    name: String,
    fileUrl: String,
    public_id: String,
    fileType: String,
    size: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Document", documentSchema);