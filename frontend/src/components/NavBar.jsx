
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function NavBar() {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav>
      <h2>MediSlot</h2>

      <div>
        <Link to="/book">Book Appointment</Link>
        {' | '}
        <Link to="/my-appointments">My Appointments</Link>

        {role === 'doctor' && (
          <>
            {' | '}
            <Link to="/doctor">Doctor Panel</Link>
          </>
        )}

        {user && (
          <button onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
