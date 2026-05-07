const ContactMessage = require('../models/ContactMessage');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Submit contact message
// @route   POST /api/contact
// @access  Public
const submitMessage = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    throw new ApiError(400, 'Name, email, and message are required');
  }

  await ContactMessage.create({ name, email, message });

  res.status(201).json({
    success: true,
    message: 'Your message has been received. We will respond within 4 hours.',
  });
});

// @desc    Get all messages
// @route   GET /api/contact
// @access  Private/Admin
const getAllMessages = asyncHandler(async (req, res) => {
  const { read } = req.query;

  let filter = {};
  if (read !== undefined) filter.read = read === 'true';

  const messages = await ContactMessage.find(filter).sort({ createdAt: -1 });
  const total = await ContactMessage.countDocuments(filter);

  res.json({
    success: true,
    total,
    messages,
  });
});

// @desc    Mark message as read
// @route   PATCH /api/contact/:id/read
// @access  Private/Admin
const markAsRead = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { read: true, repliedAt: Date.now() },
    { new: true }
  );

  if (!message) {
    throw new ApiError(404, 'Message not found');
  }

  res.json({
    success: true,
    message,
  });
});

// @desc    Delete message
// @route   DELETE /api/contact/:id
// @access  Private/Admin
const deleteMessage = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findById(req.params.id);

  if (!message) {
    throw new ApiError(404, 'Message not found');
  }

  await message.deleteOne();

  res.json({
    success: true,
    message: 'Message removed',
  });
});

module.exports = {
  submitMessage,
  getAllMessages,
  markAsRead,
  deleteMessage,
};