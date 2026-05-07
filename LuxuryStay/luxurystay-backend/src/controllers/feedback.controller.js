const Feedback = require('../models/Feedback');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Submit feedback
// @route   POST /api/feedback
// @access  Private
const submitFeedback = asyncHandler(async (req, res) => {
    const { bookingId, rating, comment } = req.body;

    const feedback = await Feedback.create({
        user: req.user._id,
        booking: bookingId,
        rating,
        comment,
    });

    res.status(201).json({
        success: true,
        feedback,
    });
});

// @desc    Get all feedback
// @route   GET /api/feedback
// @access  Public
const getAllFeedback = asyncHandler(async (req, res) => {
    const feedback = await Feedback.find()
        .populate('user', 'name avatar')
        .sort({ createdAt: -1 });

    res.json({
        success: true,
        count: feedback.length,
        feedback,
    });
});

// @desc    Delete feedback
// @route   DELETE /api/feedback/:id
// @access  Private/Admin
const deleteFeedback = asyncHandler(async (req, res) => {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
        throw new ApiError(404, 'Feedback not found');
    }

    await feedback.deleteOne();

    res.json({
        success: true,
        message: 'Feedback removed',
    });
});

module.exports = {
    submitFeedback,
    getAllFeedback,
    deleteFeedback,
};
