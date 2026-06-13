const router = require('express').Router();
const Booking = require('../models/Booking');

// POST a new booking
router.post('/', async (req, res) => {
  try {
    const { eventId, eventTitle, name, email, phone, paymentStatus, paymentAmount, transactionId } = req.body;
    const newBooking = new Booking({ eventId, eventTitle, name, email, phone, paymentStatus, paymentAmount, transactionId });
    const savedBooking = await newBooking.save();
    res.status(201).json(savedBooking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET bookings by email (for users to check status)
router.get('/search/:email', async (req, res) => {
  try {
    const email = req.params.email;
    const bookings = await Booking.find({ email: email }).sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET all bookings (for admins)
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update a booking status (for admins)
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.status(200).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
