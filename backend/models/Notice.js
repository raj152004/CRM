// models/Notice.js
const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
  },
  forAll: {
    type: Boolean,
    default: true, // sab employees ke liye
  },
}, { timestamps: true });

module.exports = mongoose.model("Notice", noticeSchema);