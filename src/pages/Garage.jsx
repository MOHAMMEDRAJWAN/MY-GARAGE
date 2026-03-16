import React, { useState } from 'react';
import useGarageStore from '../store';
import { Settings2, Wrench, MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Garage() {
  const { vehicles, activeVehicleId, setActiveVehicle } = useGarageStore();
  const navigate = useNavigate();

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title text-gradient">Your Garage</h1>
          <p className="page-subtitle">Manage your vehicles and active models</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/add-vehicle')}>+ Add Vehicle</button>
      </div>

      <div className="grid-3">
        {vehicles.map(v => (
          <div 
            key={v.id} 
            className="card" 
            style={{ 
              borderColor: v.id === activeVehicleId ? 'var(--primary)' : 'var(--glass-border)',
              boxShadow: v.id === activeVehicleId ? '0 0 20px var(--primary-glow)' : 'none'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>{v.name}</h3>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', padding: '2px 8px', background: 'var(--bg-surface)', borderRadius: '12px' }}>
                  {v.type}
                </span>
              </div>
              <button className="btn btn-icon" style={{ background: 'transparent', color: 'var(--text-muted)' }}>
                <MoreVertical size={18} />
              </button>
            </div>
            
            <div style={{ background: 'rgba(0,0,0,0.3)', height: '140px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', border: '1px dashed rgba(255,255,255,0.1)' }}>
               {/* This is a placeholder for a 3D thumbnail or static image */}
               <span className="text-muted">No Image</span>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
              <div style={{ flex: 1, background: 'var(--bg-surface)', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Odo</div>
                <div style={{ fontWeight: 600 }}>{v.maintenance?.kilometers} km</div>
              </div>
              <div style={{ flex: 1, background: 'var(--bg-surface)', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Econ</div>
                <div style={{ fontWeight: 600 }}>{v.maintenance?.fuelEconomy} kmpl</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                className={`btn ${v.id === activeVehicleId ? 'btn-primary' : 'btn-secondary'}`} 
                style={{ flex: 1, padding: '8px' }}
                onClick={() => setActiveVehicle(v.id)}
              >
                {v.id === activeVehicleId ? 'Active' : 'Set Active'}
              </button>
              <button 
                className="btn btn-secondary" 
                style={{ padding: '8px' }}
                onClick={() => {
                  setActiveVehicle(v.id);
                  navigate('/customisation');
                }}
                title="Customize"
              >
                <Settings2 size={16} />
              </button>
              <button 
                className="btn btn-secondary" 
                style={{ padding: '8px' }}
                onClick={() => {
                  setActiveVehicle(v.id);
                  navigate('/maintenance');
                }}
                title="Maintenance"
              >
                <Wrench size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
