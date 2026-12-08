
const express = require('express');
const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');

const router = express.Router();

// Get all doctors
router.get('/', async (req, res, next) => {
  try {
    const doctors = await Doctor.find();

    res.status(200).json({
      success: true,
      doctors
    });
  } catch (error) {
    next(error);
  }
});

// Update doctor availability
router.patch('/:id', authGuard, authorize('doctor'), async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid doctor ID'
      });
    }

    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    doctor.isAvailable = !doctor.isAvailable;
    await doctor.save();

    res.status(200).json({
      success: true,
      message: 'Doctor availability updated',
      doctor
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
