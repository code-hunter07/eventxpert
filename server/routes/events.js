const router = require('express').Router();
const Event = require('../models/Event');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Configure Multer for local storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-event-' + file.originalname);
  }
});
const upload = multer({ storage });

// GET all events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.status(200).json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new event (For Admins)
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { title, description, date, location, price, createdBy } = req.body;
    
    // In a real app, you'd check JWT token for admin role here.
    // Since we're sending createdBy from frontend, we trust it for now.

    const image = req.file ? `/uploads/${req.file.filename}` : '';

    const newEvent = new Event({
      title,
      description,
      date,
      location,
      price,
      image,
      createdBy
    });

    const savedEvent = await newEvent.save();
    res.status(201).json(savedEvent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE an event (For Admins)
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const { title, description, date, location, price, createdBy } = req.body;
    
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    let image = event.image; // keep old image by default
    if (req.file) {
      image = `/uploads/${req.file.filename}`;
      // Optionally delete old image file here if desired
    }

    event.title = title || event.title;
    event.description = description || event.description;
    event.date = date || event.date;
    event.location = location || event.location;
    event.price = price !== undefined ? price : event.price;
    event.image = image;

    const updatedEvent = await event.save();
    res.status(200).json(updatedEvent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE an event (For Admins)
router.delete('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    await Event.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Event deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
