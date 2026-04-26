import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import LanguageSwitcher from './components/LanguageSwitcher';
import Landing from './pages/Landing';
import SOS from './pages/SOS';
import RegisterVehicle from './pages/RegisterVehicle';
import DriverDashboard from './pages/DriverDashboard';
import AdminDashboard from './pages/AdminDashboard';
import LiveMap from './pages/LiveMap';

function App() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col font-body bg-resq-navy text-white overflow-x-hidden">
      {/* Hide global navbar on landing page since it has its own nav */}
      {!isLanding && <Navbar />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/sos" element={<SOS />} />
          <Route path="/register" element={<RegisterVehicle />} />
          <Route path="/driver" element={<DriverDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/map" element={<LiveMap />} />
        </Routes>
      </main>
      {/* Global floating language switcher */}
      <LanguageSwitcher />
    </div>
  );
}

export default App;
