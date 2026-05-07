const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['Studio', 'Deluxe', 'Suite', 'Villa', 'Penthouse'],
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  size: {
    type: Number,
  },
  guests: {
    type: Number,
    default: 2,
  },
  floor: {
    type: String,
  },
  view: {
    type: String,
  },
  shortDescription: {
    type: String,
  },
  description: {
    type: String,
  },
  amenities: [{ type: String }],
  highlights: [{ type: String }],
  images: [{ type: String }],
  badge: {
    type: String,
    default: null,
  },
  status: {
    type: String,
    enum: ['Available', 'Cleaning', 'Occupied'],
    default: 'Available',
  },
  rating: {
    type: Number,
    default: 5.0,
    min: 0,
    max: 5,
  },
  reviewCount: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Add index on category and status
roomSchema.index({ category: 1, status: 1 });

module.exports = mongoose.model('Room', roomSchema);