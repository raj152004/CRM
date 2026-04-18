const mongoose = require('mongoose');
const { Schema } = mongoose;

const leadSchema = new Schema(
  {  
    petrolPumpName: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: true,
    },  leadType: {
      type: String,
      enum: [
        "Fuel Order",
        "Lubricant / Oil",
        "New Business Inquiry",
        "Credit / Account Request",
        "Complaint / Issue",
        "General Inquiry",
      ],
    },

    callStatus: {
      type: String,
      enum: [
        "Not Called Yet",
        "Connected",
        "Not Answered",
        "Busy",
        "Switch Off",
        "Wrong Number",
        "Call Back Later",
      ],
      default: "Not Called Yet",
    },

    leadStage: {
      type: String,
      enum: [
        "New",
        "Contacted",
        "Requirement Understood",
        "Follow-up Needed",
        "Order Confirmed",
        "Closed Won",
        "Closed Lost",
      ],
      default: "New",
    },

    leadStatus: {
      type: String,
      enum: ["Hot", "Warm", "Cold", "Not Interested", "On Hold"],
    },

    followUpDate: Date,
    followUpTime: String,
    address: {
      type: String,
      required: true,
    },
    
     district: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    contact: {
      type: String,
      required: true,
    },
    source: {
      type: String,
      enum: ['manual', 'excel'],
      default: 'manual',
    },
    excelFileName: {
      type: String, 
    },
     description: {
      type: String
     },
      
  },
  
  { timestamps: true }
);

module.exports = mongoose.model('Lead', leadSchema);
