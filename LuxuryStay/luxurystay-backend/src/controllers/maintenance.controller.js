const MaintenanceRequest = require('../models/MaintenanceRequest');
const Room = require('../models/Room');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Report maintenance issue
// @route   POST /api/maintenance
// @access  Private
const reportIssue = asyncHandler(async (req, res) => {
    const { roomId, issueDescription, category, priority } = req.body;

    const request = await MaintenanceRequest.create({
        room: roomId,
        reportedBy: req.user._id,
        issueDescription,
        category,
        priority,
    });

    res.status(201).json({
        success: true,
        request,
    });
});

// @desc    Get all maintenance requests
// @route   GET /api/maintenance
// @access  Private/Staff
const getRequests = asyncHandler(async (req, res) => {
    const { status, category, priority } = req.query;
    let filter = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (priority) filter.priority = priority;

    const requests = await MaintenanceRequest.find(filter)
        .populate('room', 'name floor')
        .populate('reportedBy', 'name role')
        .populate('assignedTo', 'name')
        .sort({ priority: 1, createdAt: -1 });

    res.json({
        success: true,
        count: requests.length,
        requests,
    });
});

// @desc    Update maintenance status
// @route   PATCH /api/maintenance/:id
// @access  Private/Staff
const updateMaintenanceStatus = asyncHandler(async (req, res) => {
    const { status, resolutionNotes, assignedTo } = req.body;
    const request = await MaintenanceRequest.findById(req.params.id);

    if (!request) {
        throw new ApiError(404, 'Maintenance request not found');
    }

    if (status) request.status = status;
    if (resolutionNotes) request.resolutionNotes = resolutionNotes;
    if (assignedTo) request.assignedTo = assignedTo;
    if (status === 'resolved') request.resolvedAt = Date.now();

    await request.save();

    res.json({
        success: true,
        request,
    });
});

// @desc    Delete maintenance request
// @route   DELETE /api/maintenance/:id
// @access  Private/Admin
const deleteRequest = asyncHandler(async (req, res) => {
    const request = await MaintenanceRequest.findById(req.params.id);

    if (!request) {
        throw new ApiError(404, 'Maintenance request not found');
    }

    await request.deleteOne();

    res.json({
        success: true,
        message: 'Maintenance request removed',
    });
});

module.exports = {
    reportIssue,
    getRequests,
    updateMaintenanceStatus,
    deleteRequest,
};
