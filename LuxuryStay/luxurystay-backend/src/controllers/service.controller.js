const ServiceRequest = require('../models/ServiceRequest');
const Booking = require('../models/Booking');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Request service
// @route   POST /api/services
// @access  Private
const requestService = asyncHandler(async (req, res) => {
    const { bookingId, serviceType, description, requestedTime, cost } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
        throw new ApiError(404, 'Booking not found');
    }

    // Check if booking belongs to user
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        throw new ApiError(403, 'Not authorized');
    }

    const request = await ServiceRequest.create({
        booking: bookingId,
        user: req.user._id,
        serviceType,
        description,
        requestedTime,
        cost: cost || 0,
    });

    res.status(201).json({
        success: true,
        request,
    });
});

// @desc    Get my service requests
// @route   GET /api/services/my
// @access  Private
const getMyServiceRequests = asyncHandler(async (req, res) => {
    const requests = await ServiceRequest.find({ user: req.user._id })
        .populate('booking', 'room')
        .sort({ createdAt: -1 });

    res.json({
        success: true,
        count: requests.length,
        requests,
    });
});

// @desc    Get all service requests
// @route   GET /api/services/all
// @access  Private/Staff
const getAllServiceRequests = asyncHandler(async (req, res) => {
    const { status, serviceType } = req.query;
    let filter = {};
    if (status) filter.status = status;
    if (serviceType) filter.serviceType = serviceType;

    const requests = await ServiceRequest.find(filter)
        .populate('user', 'name')
        .populate({
            path: 'booking',
            populate: { path: 'room' }
        })
        .sort({ createdAt: -1 });

    res.json({
        success: true,
        count: requests.length,
        requests,
    });
});

// @desc    Update service status
// @route   PATCH /api/services/:id
// @access  Private/Staff
const updateServiceStatus = asyncHandler(async (req, res) => {
    const { status, cost } = req.body;
    const request = await ServiceRequest.findById(req.params.id);

    if (!request) {
        throw new ApiError(404, 'Service request not found');
    }

    if (status) request.status = status;
    if (cost !== undefined) request.cost = cost;
    if (status === 'completed') request.completedAt = Date.now();

    await request.save();

    res.json({
        success: true,
        request,
    });
});

module.exports = {
    requestService,
    getMyServiceRequests,
    getAllServiceRequests,
    updateServiceStatus,
};
