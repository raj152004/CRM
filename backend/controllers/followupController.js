const FollowUp = require('../models/Followup');

// 1. Get all follow-ups for the logged-in employee
exports.getFollowUps = async (req, res) => {
  try {
    const followUps = await FollowUp.find({ assignedTo: req.user.id })
      .populate('lead', 'roCode name contact state address')
      .sort({ followUpDate: 1 }); 
      
    res.json(followUps);
  } catch (err) {
    console.error("Error fetching follow-ups:", err);
    res.status(500).json({ message: 'Error fetching follow-ups', error: err.message });
  }
};

// 2. Update follow-up status (e.g., Pending to Completed)
exports.updateFollowUpStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, remarks } = req.body;

    const followUp = await FollowUp.findById(id);
    if (!followUp) return res.status(404).json({ message: 'Follow-up not found' });

    if (status) followUp.status = status;
    if (remarks) followUp.remarks = remarks; 

    await followUp.save();
    res.json({ message: 'Follow-up updated successfully', followUp });
  } catch (err) {
    res.status(500).json({ message: 'Error updating follow-up', error: err.message });
  }
};