require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const enquiryRoutes = require('./routes/enquiry');
const registerRoutes = require('./routes/register');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/workshop';
mongoose.set('strictQuery', false);
mongoose.connect(MONGODB_URI).catch(() => {});

// Routes
app.use('/api/enquiry', enquiryRoutes);
app.use('/api/register', registerRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Server is running' });
});

// Auto-find available port and start
function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      startServer(port + 1);
    } else {
      process.exit(1);
    }
  });
}

const PORT = parseInt(process.env.PORT, 10) || 5000;
startServer(PORT);
