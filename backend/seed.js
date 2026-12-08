
require('dotenv').config();

const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');

const doctors = [
  {
    name: 'Dr. Asha Patel',
    specialization: 'Cardiology',
    consultationFee: 700,
    isAvailable: true
  },
  {
    name: 'Dr. Kabir Shah',
    specialization: 'Dermatology',
    consultationFee: 500,
    isAvailable: true
  },
  {
    name: 'Dr. Neha Mehta',
    specialization: 'General Physician',
    consultationFee: 400,
    isAvailable: false
  }
];

async function seedDoctors() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Doctor.deleteMany({});
    await Doctor.insertMany(doctors);

    console.log('Doctors added successfully');

    await mongoose.disconnect();
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
}

seedDoctors();
