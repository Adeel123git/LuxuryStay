const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
    required: true,
  },
  checkIn: {
    type: Date,
    required: true,
  },
  checkOut: {
    type: Date,
    required: true,
  },
  guests: {
    type: Number,
    required: true,
    min: 1,
  },
  nights: {
    type: Number,
  },
  subtotal: {
    type: Number,
  },
  tax: {
    type: Number,
  },
  total: {
    type: Number,
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending',
  },
  notes: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Pre-save hook to calculate pricing
bookingSchema.pre('save', async function (next) {
  const nights = Math.ceil((this.checkOut - this.checkIn) / 86400000);
  this.nights = nights;

  const room = await mongoose.model('Room').findById(this.room);
  const subtotal = room.price * nights;
  this.subtotal = subtotal;

  const tax = Math.round(subtotal * 0.12);
  this.tax = tax;

  this.total = subtotal + tax;

  next();
});

module.exports = mongoose.model('Booking', bookingSchema);