const mongoose = require('mongoose');

const billingSchema = new mongoose.Schema({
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
    invoiceNumber: {
        type: String,
        unique: true,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        enum: ['unpaid', 'paid', 'partially_paid', 'cancelled'],
        default: 'unpaid',
    },
    paymentMethod: {
        type: String,
        enum: ['cash', 'credit_card', 'bank_transfer', 'unspecified'],
        default: 'unspecified',
    },
    items: [{
        description: String,
        amount: Number,
        quantity: { type: Number, default: 1 }
    }],
    dueDate: {
        type: Date,
    },
    paidAt: {
        type: Date,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Billing', billingSchema);
