import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { Login } from './pages/Login';
import { CourierPanel } from './pages/CourierPanel';
import { UserProfile } from './pages/UserProfile';
import { FindCourier } from './pages/FindCourier';
import { CourierSchedule } from './pages/CourierSchedule';
import { AdminDashboard } from './pages/AdminDashboard';

const Sidebar = () => {
  const role = localStorage.getItem('userRole');
  const location = useLocation();
  if (location.pathname === '/') return null;

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col min-h-screen font-sans">
      <div className="p-8 text-blue-600 font-bold text-2xl italic">CourierApp</div>
      <nav className="flex-1 px-4 space-y-1">
        {role === 'Admin' && (
          <>
            <Link to="/admin" className="block p-3 text-sm font-bold text-gray-500 hover:bg-blue-50 rounded-xl">Dashboard</Link>
            <Link to="/admin/users" className="block p-3 text-sm font-bold text-gray-500 hover:bg-blue-50 rounded-xl">Users</Link>
            <Link to="/admin/couriers" className="block p-3 text-sm font-bold text-gray-500 hover:bg-blue-50 rounded-xl">Couriers</Link>
          </>
        )}
        {role === 'User' && (
          <>
            <Link to="/user/find" className="block p-3 text-sm font-bold text-gray-500 hover:bg-blue-50 rounded-xl">Find Courier</Link>
            <Link to="/user/requests" className="block p-3 text-sm font-bold text-gray-500 hover:bg-blue-50 rounded-xl">My Requests</Link>
            <Link to="/user/profile" className="block p-3 text-sm font-bold text-gray-500 hover:bg-blue-50 rounded-xl">Profile</Link>
          </>
        )}
        {role === 'Courier' && (
          <>
            <Link to="/courier" className="block p-3 text-sm font-bold text-gray-500 hover:bg-blue-50 rounded-xl">Dashboard</Link>
            <Link to="/courier/schedule" className="block p-3 text-sm font-bold text-gray-500 hover:bg-blue-50 rounded-xl">My Schedule</Link>
            <Link to="/courier/requests" className="block p-3 text-sm font-bold text-gray-500 hover:bg-blue-50 rounded-xl">Requests</Link>
            <Link to="/courier/profile" className="block p-3 text-sm font-bold text-gray-500 hover:bg-blue-50 rounded-xl">Profile</Link>
          </>
        )}
      </nav>
      <button onClick={() => { localStorage.clear(); window.location.href = '/'; }} className="p-8 text-left text-red-400 text-xs font-bold hover:bg-red-50">← Logout</button>
    </div>
  );
};

function App() {
  const role = localStorage.getItem('userRole');
  return (
    <Router>
      <div className="flex bg-gray-50 min-h-screen">
        <Sidebar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/admin" element={role === 'Admin' ? <AdminDashboard /> : <Navigate to="/" />} />
            <Route path="/admin/users" element={<div className="p-10 font-bold">Admin: User List Table</div>} />
            <Route path="/admin/couriers" element={<div className="p-10 font-bold">Admin: Courier List Table</div>} />
            
            <Route path="/user/find" element={<FindCourier />} />
            <Route path="/user/requests" element={<div className="p-10 text-gray-400">No active requests found.</div>} />
            <Route path="/user/profile" element={<UserProfile />} />
            
            <Route path="/courier/schedule" element={<CourierSchedule />} />
            <Route path="/courier/profile" element={<CourierPanel />} />
            <Route path="/courier" element={<div className="p-10 font-bold">Courier Dashboard</div>} />
            <Route path="/courier/requests" element={<div className="p-10 text-gray-400">No incoming requests.</div>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;