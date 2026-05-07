const mongoose = require('mongoose');
const Booking = require('./src/models/Booking');
const Billing = require('./src/models/Billing');
const dotenv = require('dotenv');

dotenv.config();

const generateAllMissingInvoices = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const confirmedBookings = await Booking.find({ status: 'confirmed' }).populate('user');
        console.log(`Found ${confirmedBookings.length} confirmed bookings`);

        for (const booking of confirmedBookings) {
            const existingBilling = await Billing.findOne({ booking: booking._id });
            if (!existingBilling) {
                const invoiceNumber = `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
                await Billing.create({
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
                    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                });
                console.log(`Generated invoice for booking ${booking._id}`);
            } else {
                console.log(`Invoice already exists for booking ${booking._id}`);
            }
        }

        console.log('Finished generating missing invoices');
        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
};

generateAllMissingInvoices();
