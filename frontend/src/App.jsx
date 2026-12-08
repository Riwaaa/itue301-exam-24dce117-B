
import { lazy, Suspense } from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';

import LoginPage from './pages/LoginPage';
import BookAppointmentPage from './pages/BookAppointmentPage';
import MyAppointmentsPage from './pages/MyAppointmentsPage';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';

const DoctorPanel = lazy(() => import('./pages/DoctorPanel'));

function ProtectedLayout() {
  return (
    <>
      <NavBar />
      <Outlet />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<ProtectedLayout />}>
          <Route path="/book" element={<BookAppointmentPage />} />
          <Route path="/my-appointments" element={<MyAppointmentsPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute requiredRole="doctor" />}>
        <Route element={<ProtectedLayout />}>
          <Route
            path="/doctor"
            element={
              <Suspense fallback={<div>Loading doctor tools…</div>}>
                <DoctorPanel />
              </Suspense>
            }
          />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
