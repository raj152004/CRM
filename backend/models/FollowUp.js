const mongoose = require('mongoose');

const followUpSchema = new mongoose.Schema({
  lead: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Lead', // Aapke Lead model ka naam
    required: true 
  },
  assignedTo: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Employee', 
    required: true 
  },
  followUpDate: { 
    type: Date, 
    required: true 
  },
  remarks: { 
    type: String, 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['Pending', 'Completed', 'Missed'], 
    default: 'Pending' 
  }
}, { timestamps: true });

module.exports = mongoose.model('FollowUp', followUpSchema);