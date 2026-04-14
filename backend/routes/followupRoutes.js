const express = require('express');
const router = express.Router();
const followUpController = require('../controllers/followupController');
const { protect } = require('../middleware/authMiddleware'); // Aapka auth middleware

// Get all follow-ups for user
router.get('/', protect, followUpController.getFollowUps);

// Update specific follow-up
router.put('/:id', protect, followUpController.updateFollowUpStatus);

module.exports = router;