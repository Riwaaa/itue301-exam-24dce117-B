const appointmentEvents = require('../events/appointmentEvents');
const express = require('express');
const mongoose = require('mongoose');

const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateAppointment = require('../middleware/validateAppointment');

const router = express.Router();

// Book an appointment
router.post(
  '/',
  authGuard,
  authorize('patient'),
  validateAppointment,
  async (req, res, next) => {
    try {
      const { doctorId, date, timeSlot, visitType } = req.body;

      const doctor = await Doctor.findById(doctorId);

      if (!doctor || !doctor.isAvailable) {
        return res.status(400).json({
          success: false,
          message: 'Doctor does not exist or is unavailable'
        });
      }

      const appointmentDate = new Date(date);
      appointmentDate.setUTCHours(0, 0, 0, 0);

      const existingAppointment = await Appointment.findOne({
        doctorId,
        date: appointmentDate,
        timeSlot,
        status: { $ne: 'cancelled' }
      });

      if (existingAppointment) {
        return res.status(409).json({
          success: false,
          message: 'This doctor already has an appointment in this time slot'
        });
      }

      const fee = Math.round(
        doctor.consultationFee * (visitType === 'video' ? 0.8 : 1)
      );

      const appointmentNo =
        'MS' + Date.now() + Math.floor(1000 + Math.random() * 9000);

      const appointment = await Appointment.create({
        appointmentNo,
        patientId: req.user.id,
        doctorId,
        date: appointmentDate,
        timeSlot,
        visitType,
        fee
      });
      
      appointmentEvents.emit('appointment-booked', {
  appointmentNo: appointment.appointmentNo,
  doctorName: doctor.name,
  date: appointment.date,
  timeSlot: appointment.timeSlot
});

      res.status(201).json({
        success: true,
        message: 'Appointment booked successfully',
        appointment
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(409).json({
          success: false,
          message: 'Appointment number already exists. Please try again.'
        });
      }

      next(error);
    }
  }
);

// Get logged-in patient's appointments
router.get(
  '/my',
  authGuard,
  authorize('patient'),
  async (req, res, next) => {
    try {
      const appointments = await Appointment.find({
        patientId: req.user.id
      })
        .populate('doctorId', 'name specialization')
        .sort({ date: -1 });

      res.status(200).json({
        success: true,
        appointments
      });
    } catch (error) {
      next(error);
    }
  }
);

// Cancel own appointment
router.patch('/:id/cancel', authGuard, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid appointment ID'
      });
    }

    const appointment = await Appointment.findOne({
      _id: req.params.id,
      patientId: req.user.id
    });

    if (!appointment) {
      return res.status(403).json({
        success: false,
        message: 'You are not allowed to cancel this appointment'
      });
    }

    if (appointment.status !== 'booked') {
      return res.status(400).json({
        success: false,
        message: 'Only booked appointments can be cancelled'
      });
    }

    appointment.status = 'cancelled';
    await appointment.save();

    res.status(200).json({
      success: true,
      message: 'Appointment cancelled successfully',
      appointment
    });
  } catch (error) {
    next(error);
  }
});


// Update appointment status (Doctor only)
router.patch(
  '/:id/status',
  authGuard,
  authorize('doctor'),
  async (req, res, next) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid appointment ID'
        });
      }

      const appointment = await Appointment.findById(req.params.id);

      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found'
        });
      }

      const statusOrder = [
        'booked',
        'checked-in',
        'in-consultation',
        'completed'
      ];

      const currentIndex = statusOrder.indexOf(appointment.status);
      const nextIndex = statusOrder.indexOf(req.body.status);

      if (nextIndex !== currentIndex + 1) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status transition'
        });
      }

      appointment.status = req.body.status;
      await appointment.save();

      res.status(200).json({
        success: true,
        message: 'Appointment status updated',
        appointment
      });
    } catch (error) {
      next(error);
    }
  }
);


module.exports = router;
