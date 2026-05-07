const mongoose = require('mongoose');

const maintenanceRequestSchema = new mongoose.Schema({
    room: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Room',
    },
    reportedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // User with role 'maintenance'
    },
    issueDescription: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        enum: ['plumbing', 'electrical', 'hvac', 'furniture', 'appliance', 'other'],
        required: true,
    },
    status: {
        type: String,
        enum: ['reported', 'in_progress', 'resolved', 'cancelled'],
        default: 'reported',
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'critical'],
        default: 'medium',
    },
    resolutionNotes: {
        type: String,
    },
    resolvedAt: {
        type: Date,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('MaintenanceRequest', maintenanceRequestSchema);
