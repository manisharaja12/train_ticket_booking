const express = require('express');
const Booking = require('../models/Booking');
const auth = require('../middleware/auth');
const router = express.Router();

// Create booking
router.post('/', auth, async (req, res) => {
  try {
    console.log('Booking request:', req.body);
    console.log('User ID:', req.userId);
    
    const pnr = 'PNR' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    const bookingData = {
      ...req.body,
      pnr,
      userId: req.userId,
      date: new Date(req.body.date)
    };
    
    const booking = new Booking(bookingData);
    const savedBooking = await booking.save();
    console.log('Booking saved:', savedBooking._id);
    
    res.status(201).json({ 
      success: true, 
      pnr, 
      bookingId: savedBooking._id, 
      ...req.body 
    });
  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({ message: 'Booking failed', error: error.message });
  }
});

// Get user bookings
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ message: 'Failed to fetch bookings', error: error.message });
  }
});

// Get booking by PNR
router.get('/:pnr', async (req, res) => {
  try {
    const booking = await Booking.findOne({ pnr: req.params.pnr });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ message: 'Failed to fetch booking', error: error.message });
  }
});

module.exports = router;