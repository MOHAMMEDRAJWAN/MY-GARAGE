import React from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { LayoutDashboard, Wrench, Settings2, Box } from 'lucide-react';
import Garage from './pages/Garage';
import Customisation from './pages/Customisation';
import Maintenance from './pages/Maintenance';
import Accessories from './pages/Accessories';
import AddVehicle from './pages/AddVehicle';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Sidebar Navigation */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <span>MY</span>GARAGE
          </div>
          <nav className="nav-menu">
            <NavLink to="/garage" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/customisation" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Settings2 size={20} />
              <span>3D Customisation</span>
            </NavLink>
            <NavLink to="/maintenance" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Wrench size={20} />
              <span>Maintenance Tracker</span>
            </NavLink>
            <NavLink to="/gears" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Box size={20} />
              <span>Passive Gears</span>
            </NavLink>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/garage" replace />} />
            <Route path="/garage" element={<Garage />} />
            <Route path="/add-vehicle" element={<AddVehicle />} />
            <Route path="/customisation" element={<Customisation />} />
            <Route path="/maintenance" element={<Maintenance />} />
            <Route path="/gears" element={<Accessories />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
