const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema({
    booking: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Booking',
        required: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    serviceType: {
        type: String,
        enum: ['room_service', 'laundry', 'transportation', 'wake_up_call', 'other'],
        required: true,
    },
    description: {
        type: String,
    },
    status: {
        type: String,
        enum: ['requested', 'accepted', 'completed', 'cancelled'],
        default: 'requested',
    },
    requestedTime: {
        type: Date,
        required: true,
    },
    completedAt: {
        type: Date,
    },
    cost: {
        type: Number,
        default: 0,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);
