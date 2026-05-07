const Booking = require('../models/Booking');
const Billing = require('../models/Billing');
const Room = require('../models/Room');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get dashboard analytics
// @route   GET /api/reports/analytics
// @access  Private/Admin
const getAnalytics = asyncHandler(async (req, res) => {
    // 1. Total Revenue
    const totalRevenue = await Billing.aggregate([
        { $match: { status: 'paid' } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    // 2. Weekly Revenue Trends (Last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const revenueTrends = await Billing.aggregate([
        { $match: { status: 'paid', createdAt: { $gte: sevenDaysAgo } } },
        {
            $group: {
                _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                dailyTotal: { $sum: "$amount" }
            }
        },
        { $sort: { "_id": 1 } }
    ]);

    // 3. Occupancy Rate
    const totalRooms = await Room.countDocuments();
    const occupiedRooms = await Room.countDocuments({ status: 'Occupied' });
    const occupancyRate = totalRooms > 0 ? (occupiedRooms / totalRooms) * 100 : 0;

    // 4. Booking Status Distribution
    const bookingStats = await Booking.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);

    // 5. Popular Room Categories
    const popularCategories = await Booking.aggregate([
        { $group: { _id: "$roomCategory", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 3 }
    ]);

    res.json({
        success: true,
        data: {
            totalRevenue: totalRevenue[0]?.total || 0,
            revenueTrends,
            occupancy: {
                total: totalRooms,
                occupied: occupiedRooms,
                rate: Math.round(occupancyRate)
            },
            bookingStats,
            popularCategories
        }
    });
});

module.exports = {
    getAnalytics
};
