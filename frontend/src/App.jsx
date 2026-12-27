import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import HotelDashboard from './pages/HotelDashboard';
import PoliceDashboard from './pages/PoliceDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AddGuest from './pages/AddGuest';
import GuestRecords from './pages/GuestRecords';
import WatchlistAlerts from './pages/WatchlistAlerts';
import AllHotels from './pages/AllHotels';

// Simple Auth Guard
const PrivateRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  if (!token) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(role)) return <Navigate to="/login" />;
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        
        {/* Hotel Routes */}
        <Route path="/hotel" element={
          <PrivateRoute allowedRoles={['hotel']}>
            <HotelDashboard />
          </PrivateRoute>
        } />
        <Route path="/hotel/add-guest" element={
          <PrivateRoute allowedRoles={['hotel']}>
            <AddGuest />
          </PrivateRoute>
        } />
        <Route path="/hotel/guests" element={
          <PrivateRoute allowedRoles={['hotel']}>
            <GuestRecords />
          </PrivateRoute>
        } />

        {/* Police Routes */}
        <Route path="/police" element={
          <PrivateRoute allowedRoles={['police']}>
            <PoliceDashboard />
          </PrivateRoute>
        } />
        <Route path="/police/alerts" element={
          <PrivateRoute allowedRoles={['police', 'admin']}>
            <WatchlistAlerts />
          </PrivateRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin" element={
          <PrivateRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </PrivateRoute>
        } />
        <Route path="/admin/hotels" element={
          <PrivateRoute allowedRoles={['admin', 'police']}>
            <AllHotels />
          </PrivateRoute>
        } />

      </Routes>
    </Router>
  );
}

export default App;
