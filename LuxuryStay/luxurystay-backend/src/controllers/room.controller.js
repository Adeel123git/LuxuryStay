const Room = require('../models/Room');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get all rooms
// @route   GET /api/rooms
// @access  Public
const getAllRooms = asyncHandler(async (req, res) => {
  const { category, available, sort, minPrice, maxPrice, page = 1, limit = 12 } = req.query;

  // Build filter
  let filter = {};
  if (category) filter.category = category;
  if (available !== undefined) {
    if (available === 'true') filter.status = 'Available';
    else filter.status = { $ne: 'Available' };
  }
  if (minPrice) filter.price = { ...filter.price, $gte: Number(minPrice) };
  if (maxPrice) filter.price = { ...filter.price, $lte: Number(maxPrice) };

  // Build sort
  let sortObj = { createdAt: -1 };
  if (sort === 'price-asc') sortObj = { price: 1 };
  else if (sort === 'price-desc') sortObj = { price: -1 };
  else if (sort === 'size') sortObj = { size: -1 };

  // Execute query
  const rooms = await Room.find(filter)
    .sort(sortObj)
    .skip((page - 1) * limit)
    .limit(Number(limit));

  const total = await Room.countDocuments(filter);
  const pages = Math.ceil(total / limit);

  res.json({
    success: true,
    count: rooms.length,
    total,
    page: Number(page),
    pages,
    rooms,
  });
});

// @desc    Get single room
// @route   GET /api/rooms/:id
// @access  Public
const getRoomById = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (!room) {
    throw new ApiError(404, 'Room not found');
  }

  res.json({
    success: true,
    room,
  });
});

// @desc    Create room
// @route   POST /api/rooms
// @access  Private/Admin
const createRoom = asyncHandler(async (req, res) => {
  const room = await Room.create(req.body);

  res.status(201).json({
    success: true,
    room,
  });
});

// @desc    Update room
// @route   PUT /api/rooms/:id
// @access  Private/Admin
const updateRoom = asyncHandler(async (req, res) => {
  const room = await Room.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!room) {
    throw new ApiError(404, 'Room not found');
  }

  res.json({
    success: true,
    room,
  });
});

// @desc    Delete room
// @route   DELETE /api/rooms/:id
// @access  Private/Admin
const deleteRoom = asyncHandler(async (req, res) => {
  const room = await Room.findByIdAndDelete(req.params.id);

  if (!room) {
    throw new ApiError(404, 'Room not found');
  }

  res.json({
    success: true,
    message: 'Room deleted',
  });
});

module.exports = {
  getAllRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
};