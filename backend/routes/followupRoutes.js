const express = require('express');
const router = express.Router();
const followUpController = require('../controllers/followupController');
const { protect } = require('../middleware/authMiddleware'); 
router.get('/', protect, followUpController.getFollowUps);
router.put('/:id', protect, followUpController.updateFollowUpStatus);

module.exports = router;