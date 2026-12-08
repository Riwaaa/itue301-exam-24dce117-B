
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AppointmentCard from '../components/AppointmentCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function MyAppointmentsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('All');
  const [type, setType] = useState('All');

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `${API_URL}/api/v1/appointments/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (response.status === 401) {
          logout();
          navigate('/');
          return;
        }

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Unable to load appointments');
        }

        const data = Array.isArray(result)
          ? result
          : result.appointments || result.data || [];

        setAppointments(data);
      } catch (err) {
        setError('Unable to load your appointments. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [token]);

  const handleCancel = async (appointmentNo) => {
    const appointment = appointments.find(
      (item) => item.appointmentNo === appointmentNo
    );

    if (!appointment) return;

    try {
      setError('');

      const response = await fetch(
        `${API_URL}/api/v1/appointments/${appointment._id}/cancel`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.status === 401) {
        logout();
        navigate('/');
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to cancel appointment');
      }

      const updatedAppointment =
        result.appointment || result.data?.appointment ||
        result.data || result;

      setAppointments((previous) =>
        previous.map((item) =>
          item._id === appointment._id
            ? {
                ...item,
                ...(updatedAppointment._id ? updatedAppointment : {}),
                status: updatedAppointment.status || 'cancelled'
              }
            : item
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredAppointments = appointments.filter(
    (appointment) =>
      (status === 'All' || appointment.status === status) &&
      (type === 'All' || appointment.visitType === type)
  );

  if (loading) {
    return <h3>Loading appointments...</h3>;
  }

  return (
    <div className="page-container">
      <h2>My Appointments</h2>

      <div className="filters">
        <label>
          Status:
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All</option>
            <option value="booked">Booked</option>
            <option value="checked-in">Checked-in</option>
            <option value="in-consultation">In-consultation</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </label>

        <label>
          Visit Type:
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="All">All</option>
            <option value="in-person">In-person</option>
            <option value="video">Video</option>
          </select>
        </label>
      </div>

      {error && <p className="error-message">{error}</p>}

      {filteredAppointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        filteredAppointments.map((appointment) => (
          <AppointmentCard
            key={appointment._id}
            appointmentNo={appointment.appointmentNo}
            doctorName={appointment.doctorId?.name || 'Doctor'}
            date={appointment.date}
            timeSlot={appointment.timeSlot}
            visitType={appointment.visitType}
            status={appointment.status}
            fee={appointment.fee}
            onCancel={handleCancel}
          />
        ))
      )}
    </div>
  );
}

export default MyAppointmentsPage;
