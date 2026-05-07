const express = require('express');
const {
  submitMessage,
  getAllMessages,
  markAsRead,
  deleteMessage,
} = require('../controllers/contact.controller');
const protect = require('../middleware/auth.middleware');
const adminOnly = require('../middleware/admin.middleware');

const router = express.Router();

router.post('/', submitMessage);
router.get('/', protect, adminOnly, getAllMessages);
router.patch('/:id/read', protect, adminOnly, markAsRead);
router.delete('/:id', protect, adminOnly, deleteMessage);

module.exports = router;