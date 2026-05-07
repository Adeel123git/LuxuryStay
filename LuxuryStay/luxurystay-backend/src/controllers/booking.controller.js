const Booking = require('../models/Booking');
const Room = require('../models/Room');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Create booking
// @route   POST /api/bookings
// @access  Private
const createBooking = asyncHandler(async (req, res) => {
  const { roomId, checkIn, checkOut, guests, notes } = req.body;

  // Validate dates
  if (!checkIn || !checkOut) {
    throw new ApiError(400, 'Check-in and check-out dates are required');
  }

  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);

  if (checkOutDate <= checkInDate) {
    throw new ApiError(400, 'Check-out must be after check-in');
  }

  // Check room exists and available
  const room = await Room.findById(roomId);
  if (!room) {
    throw new ApiError(404, 'Room not found');
  }

  if (room.status !== 'Available') {
    throw new ApiError(400, `Room is currently ${room.status}`);
  }

  // Check guests
  if (guests > room.guests) {
    throw new ApiError(400, `Maximum ${room.guests} guests allowed`);
  }

  // Create booking
  const booking = await Booking.create({
    user: req.user._id,
    room: roomId,
    checkIn: checkInDate,
    checkOut: checkOutDate,
    guests,
    notes,
  });

  // Populate room
  await booking.populate('room');

  res.status(201).json({
    success: true,
    booking,
  });
});

// @desc    Get my bookings
// @route   GET /api/bookings/my
// @access  Private
const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate('room', 'name images price category')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: bookings.length,
    bookings,
  });
});

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate('room')
    .populate('user', 'name email');

  if (!booking) {
    throw new ApiError(404, 'Booking not found');
  }

  // Check ownership
  if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new ApiError(403, 'Not authorized to view this booking');
  }

  res.json({
    success: true,
    booking,
  });
});

// @desc    Cancel booking
// @route   PATCH /api/bookings/:id/cancel
// @access  Private
const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    throw new ApiError(404, 'Booking not found');
  }

  // Check ownership
  if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new ApiError(403, 'Not authorized to cancel this booking');
  }

  if (booking.status === 'cancelled') {
    throw new ApiError(400, 'Already cancelled');
  }

  booking.status = 'cancelled';
  await booking.save();

  res.json({
    success: true,
    booking,
  });
});

// @desc    Get all bookings
// @route   GET /api/bookings/all
// @access  Private/Admin
const getAllBookings = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query;

  let filter = {};
  if (status) filter.status = status;

  const bookings = await Booking.find(filter)
    .populate('user', 'name email')
    .populate('room', 'name price')
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  const total = await Booking.countDocuments(filter);

  res.json({
    success: true,
    total,
    bookings,
  });
});

// @desc    Update booking status
// @route   PATCH /api/bookings/:id/status
// @access  Private/Admin
const updateBookingStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    throw new ApiError(404, 'Booking not found');
  }

  booking.status = status;
  await booking.save();

  res.json({
    success: true,
    booking,
  });
});

// @desc    Delete booking
// @route   DELETE /api/bookings/:id
// @access  Private/Admin
const deleteBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    throw new ApiError(404, 'Booking not found');
  }

  await booking.deleteOne();

  res.json({
    success: true,
    message: 'Booking removed',
  });
});

module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
};