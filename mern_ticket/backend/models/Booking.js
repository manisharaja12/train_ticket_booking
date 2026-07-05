const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  pnr: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  trainId: {
    type: String,
    required: true
  },
  trainName: {
    type: String,
    required: true
  },
  trainNumber: {
    type: String,
    required: true
  },
  from: {
    type: String,
    required: true
  },
  to: {
    type: String,
    required: true
  },
  departure: String,
  arrival: String,
  date: {
    type: Date,
    required: true
  },
  class: {
    type: String,
    required: true
  },
  seats: [{
    type: Number,
    required: true
  }],
  passengers: [{
    name: String,
    age: Number,
    gender: String,
    berth: String
  }],
  contactInfo: {
    email: String,
    phone: String
  },
  totalPrice: {
    type: Number,
    required: true
  },
  paymentMethod: String,
  status: {
    type: String,
    enum: ['confirmed', 'cancelled', 'pending'],
    default: 'confirmed'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Booking', bookingSchema);