const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const authRoute = require('./routes/auth');
const eventsRoute = require('./routes/events');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch((err) => console.log('MongoDB Connection Error:', err));

const inquiriesRoute = require('./routes/inquiries');
const bookingsRoute = require('./routes/bookings');

// Routes
app.use('/api/auth', authRoute);
app.use('/api/events', eventsRoute);
app.use('/api/inquiries', inquiriesRoute);
app.use('/api/bookings', bookingsRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
