const router = require('express').Router();
const Inquiry = require('../models/Inquiry');

// POST a new inquiry
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const newInquiry = new Inquiry({ name, email, subject, message });
    const savedInquiry = await newInquiry.save();
    res.status(201).json(savedInquiry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET all inquiries (for admins)
router.get('/', async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.status(200).json(inquiries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE an inquiry (for admins)
router.delete('/:id', async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) return res.status(404).json({ message: 'Inquiry not found' });
    await Inquiry.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Inquiry deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
