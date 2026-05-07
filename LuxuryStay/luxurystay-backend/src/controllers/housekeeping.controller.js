const HousekeepingTask = require('../models/HousekeepingTask');
const Room = require('../models/Room');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Create housekeeping task
// @route   POST /api/housekeeping
// @access  Private/Admin|Receptionist
const createTask = asyncHandler(async (req, res) => {
    const { roomId, taskType, priority, notes } = req.body;

    const room = await Room.findById(roomId);
    if (!room) {
        throw new ApiError(404, 'Room not found');
    }

    const task = await HousekeepingTask.create({
        room: roomId,
        taskType,
        priority,
        notes,
    });

    res.status(201).json({
        success: true,
        task,
    });
});

// @desc    Get all tasks
// @route   GET /api/housekeeping
// @access  Private/Admin|Staff
const getTasks = asyncHandler(async (req, res) => {
    const { status, assignedTo } = req.query;
    let filter = {};
    if (status) filter.status = status;
    if (assignedTo) filter.assignedTo = assignedTo;

    const tasks = await HousekeepingTask.find(filter)
        .populate('room', 'name floor status')
        .populate('assignedTo', 'name')
        .sort({ priority: 1, createdAt: -1 });

    res.json({
        success: true,
        count: tasks.length,
        tasks,
    });
});

// @desc    Update task status
// @route   PATCH /api/housekeeping/:id
// @access  Private/Staff
const updateTaskStatus = asyncHandler(async (req, res) => {
    const { status, notes } = req.body;
    const task = await HousekeepingTask.findById(req.params.id);

    if (!task) {
        throw new ApiError(404, 'Task not found');
    }

    if (status) task.status = status;
    if (notes) task.notes = notes;
    if (status === 'completed') task.completedAt = Date.now();

    await task.save();

    res.json({
        success: true,
        task,
    });
});

// @desc    Assign task
// @route   PATCH /api/housekeeping/:id/assign
// @access  Private/Admin|Manager
const assignTask = asyncHandler(async (req, res) => {
    const { assignedTo } = req.body;
    const task = await HousekeepingTask.findById(req.params.id);

    if (!task) {
        throw new ApiError(404, 'Task not found');
    }

    task.assignedTo = assignedTo;
    await task.save();

    res.json({
        success: true,
        task,
    });
});

// @desc    Delete housekeeping task
// @route   DELETE /api/housekeeping/:id
// @access  Private/Admin
const deleteTask = asyncHandler(async (req, res) => {
    const task = await HousekeepingTask.findById(req.params.id);

    if (!task) {
        throw new ApiError(404, 'Task not found');
    }

    await task.deleteOne();

    res.json({
        success: true,
        message: 'Task removed',
    });
});

module.exports = {
    createTask,
    getTasks,
    updateTaskStatus,
    assignTask,
    deleteTask,
};
