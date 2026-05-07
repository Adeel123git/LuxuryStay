const Billing = require('../models/Billing');
const Booking = require('../models/Booking');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Generate invoice for a booking
// @route   POST /api/billing/generate/:bookingId
// @access  Private/Admin
const generateInvoice = asyncHandler(async (req, res) => {
    const booking = await Booking.findById(req.params.bookingId).populate('user');
    if (!booking) {
        throw new ApiError(404, 'Booking not found');
    }

    // Check if invoice already exists
    const existingBilling = await Billing.findOne({ booking: booking._id });
    if (existingBilling) {
        return res.json({
            success: true,
            billing: existingBilling,
            message: 'Invoice already exists'
        });
    }

    const invoiceNumber = `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const billing = await Billing.create({
        booking: booking._id,
        user: booking.user._id,
        invoiceNumber,
        amount: booking.total,
        items: [
            {
                description: `Room stay (${booking.nights} nights)`,
                amount: booking.subtotal,
                quantity: 1
            },
            {
                description: 'Taxes',
                amount: booking.tax,
                quantity: 1
            }
        ],
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    });

    res.status(201).json({
        success: true,
        billing,
    });
});

// @desc    Get all invoices
// @route   GET /api/billing/all
// @access  Private/Admin
const getAllInvoices = asyncHandler(async (req, res) => {
    const { status, page = 1, limit = 10 } = req.query;
    let filter = {};
    if (status) filter.status = status;

    const invoices = await Billing.find(filter)
        .populate('user', 'name email')
        .populate('booking', 'room checkIn checkOut')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(Number(limit));

    const total = await Billing.countDocuments(filter);

    res.json({
        success: true,
        total,
        invoices,
    });
});

// @desc    Get my invoices
// @route   GET /api/billing/my
// @access  Private
const getMyInvoices = asyncHandler(async (req, res) => {
    const invoices = await Billing.find({ user: req.user._id })
        .populate('booking', 'room checkIn checkOut')
        .sort({ createdAt: -1 });

    res.json({
        success: true,
        count: invoices.length,
        invoices,
    });
});

// @desc    Update invoice status
// @route   PATCH /api/billing/:id/status
// @access  Private/Admin
const updateInvoiceStatus = asyncHandler(async (req, res) => {
    const { status, paymentMethod } = req.body;
    const billing = await Billing.findById(req.params.id);

    if (!billing) {
        throw new ApiError(404, 'Invoice not found');
    }

    if (status) billing.status = status;
    if (paymentMethod) billing.paymentMethod = paymentMethod;
    if (status === 'paid') billing.paidAt = Date.now();

    await billing.save();

    res.json({
        success: true,
        billing,
    });
});

// @desc    Delete invoice
// @route   DELETE /api/billing/:id
// @access  Private/Admin
const deleteInvoice = asyncHandler(async (req, res) => {
    const billing = await Billing.findById(req.params.id);

    if (!billing) {
        throw new ApiError(404, 'Invoice not found');
    }

    await billing.deleteOne();

    res.json({
        success: true,
        message: 'Invoice removed',
    });
});

module.exports = {
    generateInvoice,
    getAllInvoices,
    getMyInvoices,
    updateInvoiceStatus,
    deleteInvoice,
};
