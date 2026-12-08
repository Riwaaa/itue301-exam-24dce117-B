
const express = require('express');
const mongoose = require('mongoose');
const NodeCache = require('node-cache');

const Doctor = require('../models/Doctor');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');

const router = express.Router();

// Cache expires after 60 seconds
const doctorCache = new NodeCache({ stdTTL: 60 });

// Get all doctors with caching
router.get('/', async (req, res, next) => {
  try {
    const cachedDoctors = doctorCache.get('doctors');

    if (cachedDoctors) {
      res.set('X-Cache', 'HIT');

      return res.status(200).json({
        success: true,
        doctors: cachedDoctors
      });
    }

    const doctors = await Doctor.find();

    doctorCache.set('doctors', doctors);

    res.set('X-Cache', 'MISS');

    res.status(200).json({
      success: true,
      doctors
    });
  } catch (error) {
    next(error);
  }
});

// Update doctor availability
router.patch(
  '/:id',
  authGuard,
  authorize('doctor'),
  async (req, res, next) => {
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

      // Clear cached doctor data
      doctorCache.del('doctors');

      res.status(200).json({
        success: true,
        message: 'Doctor availability updated',
        doctor
      });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
