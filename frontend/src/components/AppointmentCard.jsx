
function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel
}) {
  const statusColors = {
    booked: 'blue',
    'checked-in': 'teal',
    'in-consultation': 'orange',
    completed: 'green',
    cancelled: 'grey'
  };

  const formattedDate = new Date(date).toLocaleDateString('en-GB');

  return (
    <div className="appointment-card">
      <h3>Appointment No: {appointmentNo}</h3>

      <p>Doctor: {doctorName}</p>
      <p>Date: {formattedDate}</p>
      <p>Time Slot: {timeSlot}</p>
      <p>Visit Type: {visitType}</p>
      <p>Fee: ₹{fee}</p>

      {visitType === 'video' && (
        <span className="video-tag">VIDEO</span>
      )}

      <p>
        Status:{' '}
        <span
          className="status-badge"
          style={{
            backgroundColor: statusColors[status] || 'grey',
            color: 'white',
            padding: '5px 10px',
            borderRadius: '12px'
          }}
        >
          {status}
        </span>
      </p>

      {status === 'booked' && (
        <button onClick={() => onCancel(appointmentNo)}>
          Cancel Appointment
        </button>
      )}
    </div>
  );
}

export default AppointmentCard;
