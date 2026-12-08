
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '12:00', '12:30'
];

function BookAppointmentPage() {
  const { token } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('09:00');
  const [visitType, setVisitType] = useState('in-person');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(`${API_URL}/api/v1/doctors`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Unable to load doctors');
        }

        const data = Array.isArray(result)
          ? result
          : result.doctors || result.data || [];

        setDoctors(data.filter((doctor) => doctor.isAvailable));
      } catch (err) {
        setError(err.message);
      }
    };

    fetchDoctors();
  }, []);

  const selectedDoctor = doctors.find(
    (doctor) => doctor._id === doctorId
  );

  const payableFee = selectedDoctor
    ? Math.round(
        selectedDoctor.consultationFee *
        (visitType === 'video' ? 0.8 : 1)
      )
    : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!doctorId || !date || !timeSlot) {
      setError('Please fill in all appointment details.');
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/v1/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          doctorId,
          date,
          timeSlot,
          visitType
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to book appointment');
      }

      const appointment = result.appointment || result.data || result;

      setMessage(
        `Appointment booked successfully! Appointment No: ${appointment.appointmentNo}`
      );

      setDate('');
      setTimeSlot('09:00');
      setVisitType('in-person');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h2>Book an Appointment</h2>

      <form onSubmit={handleSubmit}>
        <label>Choose Doctor:</label>
        <select
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
          required
        >
          <option value="">Select a doctor</option>
          {doctors.map((doctor) => (
            <option key={doctor._id} value={doctor._id}>
              {doctor.name} - {doctor.specialization}
            </option>
          ))}
        </select>

        <label>Choose Date:</label>
        <input
          type="date"
          value={date}
          min={new Date().toLocaleDateString('en-CA')}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <label>Choose Time Slot:</label>
        <select
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
        >
          {timeSlots.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>

        <label>Visit Type:</label>
        <select
          value={visitType}
          onChange={(e) => setVisitType(e.target.value)}
        >
          <option value="in-person">In-person</option>
          <option value="video">Video</option>
        </select>

        <h3>Payable fee: ₹{payableFee}</h3>

        <button type="submit" disabled={loading || doctors.length === 0}>
          {loading ? 'Booking...' : 'Book Appointment'}
        </button>
      </form>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default BookAppointmentPage;
