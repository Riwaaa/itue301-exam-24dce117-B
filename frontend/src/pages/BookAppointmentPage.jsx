
import { useState } from 'react';

function BookAppointmentPage() {
  const doctors = [
    { id: 1, name: 'Dr. Asha Patel', consultationFee: 700 },
    { id: 2, name: 'Dr. Kabir Shah', consultationFee: 500 },
    { id: 3, name: 'Dr. Neha Mehta', consultationFee: 400 }
  ];

  const [doctor, setDoctor] = useState('1');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [visitType, setVisitType] = useState('in-person');

  const selectedDoctor = doctors.find(
    (item) => item.id === Number(doctor)
  );

  const fee = Math.round(
    selectedDoctor.consultationFee *
    (visitType === 'video' ? 0.8 : 1)
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Appointment details are ready!');
  };

  return (
    <div>
      <h1>Book an Appointment</h1>

      <form onSubmit={handleSubmit}>
        <label>Select Doctor</label>
        <select
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
        >
          {doctors.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <br /><br />

        <label>Select Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <br /><br />

        <label>Select Time Slot</label>
        <select
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
          required
        >
          <option value="">Choose a time</option>
          <option value="10:00 AM">10:00 AM</option>
          <option value="11:00 AM">11:00 AM</option>
          <option value="12:00 PM">12:00 PM</option>
          <option value="02:00 PM">02:00 PM</option>
        </select>

        <br /><br />

        <label>Visit Type</label>
        <select
          value={visitType}
          onChange={(e) => setVisitType(e.target.value)}
        >
          <option value="in-person">In Person</option>
          <option value="video">Video Consultation</option>
        </select>

        <h3>Consultation Fee: ₹{fee}</h3>

        <button type="submit">Book Appointment</button>
      </form>
    </div>
  );
}

export default BookAppointmentPage;
