const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

// Load models
require('./src/models/User');
require('./src/models/Room');
const Booking = require('./src/models/Booking');
const Billing = require('./src/models/Billing');

const test = async () => {
    try {
        console.log('Connecting to:', process.env.MONGO_URI);
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected!');

        const count = await Booking.countDocuments();
        console.log('Total bookings:', count);

        const confirmed = await Booking.find({ status: 'confirmed' });
        console.log('Confirmed bookings:', confirmed.length);

        for (const b of confirmed) {
            console.log('Processing booking:', b._id);
            const exists = await Billing.findOne({ booking: b._id });
            if (!exists) {
                const invoiceNumber = `INV-FIX-${Date.now()}`;
                await Billing.create({
                    booking: b._id,
                    user: b.user,
                    invoiceNumber,
                    amount: b.total || 0,
                    status: 'unpaid',
                    paymentMethod: 'unspecified'
                });
                console.log('Generated invoice:', invoiceNumber);
            }
        }
        process.exit(0);
    } catch (err) {
        console.error('CRITICAL ERROR:', err);
        process.exit(1);
    }
};

test();
