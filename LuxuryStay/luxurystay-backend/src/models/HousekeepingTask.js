const mongoose = require('mongoose');

const housekeepingTaskSchema = new mongoose.Schema({
    room: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Room',
        required: true,
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // User with role 'housekeeping'
    },
    taskType: {
        type: String,
        enum: ['regular_cleaning', 'deep_cleaning', 'turn_down', 'inspection'],
        default: 'regular_cleaning',
    },
    status: {
        type: String,
        enum: ['pending', 'in_progress', 'completed', 'verified'],
        default: 'pending',
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: 'medium',
    },
    notes: {
        type: String,
    },
    completedAt: {
        type: Date,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('HousekeepingTask', housekeepingTaskSchema);
