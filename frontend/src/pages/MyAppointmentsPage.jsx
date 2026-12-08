
import { useState } from 'react';
import AppointmentCard from '../components/AppointmentCard';

function MyAppointmentsPage() {
  const [filter, setFilter] = useState('all');

  const [appointments] = useState([
    {
      appointmentNo: 'APT101',
      doctorName: 'Dr. Asha Patel',
      date: '2026-12-10',
      timeSlot: '10:00 AM',
      visitType: 'in-person',
      status: 'booked',
      fee: 700
    },
    {
      appointmentNo: 'APT102',
      doctorName: 'Dr. Kabir Shah',
      date: '2026-12-11',
      timeSlot: '11:00 AM',
      visitType: 'video',
      status: 'checked-in',
      fee: 400
    },
    {
      appointmentNo: 'APT103',
      doctorName: 'Dr. Neha Mehta',
      date: '2026-12-12',
      timeSlot: '12:00 PM',
      visitType: 'in-person',
      status: 'completed',
      fee: 400
    }
  ]);

  const filteredAppointments =
    filter === 'all'
      ? appointments
      : appointments.filter(
          (appointment) => appointment.status === filter
        );

  const handleCancel = (appointmentNo) => {
    alert(`Cancel appointment: ${appointmentNo}`);
  };

  return (
    <div>
      <h1>My Appointments</h1>

      <label>Filter by Status: </label>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">All Appointments</option>
        <option value="booked">Booked</option>
        <option value="checked-in">Checked In</option>
        <option value="in-consultation">In Consultation</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <div>
        {filteredAppointments.map((appointment) => (
          <AppointmentCard
            key={appointment.appointmentNo}
            {...appointment}
            onCancel={handleCancel}
          />
        ))}
      </div>
    </div>
  );
}

export default MyAppointmentsPage;
