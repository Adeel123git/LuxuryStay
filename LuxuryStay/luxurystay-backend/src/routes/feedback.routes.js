const express = require('express');
const router = express.Router();
const { submitFeedback, getAllFeedback, deleteFeedback } = require('../controllers/feedback.controller');
const protect = require('../middleware/auth.middleware');
const admin = require('../middleware/admin.middleware');

router.get('/', getAllFeedback);
router.post('/', protect, submitFeedback);
router.delete('/:id', protect, admin, deleteFeedback);

module.exports = router;
