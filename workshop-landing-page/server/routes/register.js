const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');

// GET /api/register - Test route
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Register API is working'
  });
});

// POST /api/register - Register a new student
router.post('/', async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    // Validate all required fields
    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Email format validation
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }

    // Phone length validation
    if (phone.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Phone number must be at least 10 digits'
      });
    }

    // Save to database
    const newEnquiry = new Enquiry({ name, email, phone });
    await newEnquiry.save();

    return res.status(201).json({
      success: true,
      message: 'Registration submitted successfully'
    });

  } catch (error) {
    console.error('Error submitting registration:', error);

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Server error while processing registration'
    });
  }
});

module.exports = router;
