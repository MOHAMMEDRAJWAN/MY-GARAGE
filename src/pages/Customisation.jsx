import React from 'react';
import useGarageStore from '../store';
import ThreeDViewer from '../components/ThreeDViewer';

const AVAILABLE_ACCESSORIES = [
  { id: 'acc-exhaust', name: 'Performance Exhaust', price: '$250', type: 'Performance' },
  { id: 'acc-windshield', name: 'Touring Windshield', price: '$120', type: 'Touring' }
];

export default function Customisation() {
  const { vehicles, activeVehicleId, toggleAccessory } = useGarageStore();
  const activeVehicle = vehicles.find(v => v.id === activeVehicleId);

  if (!activeVehicle) {
    return (
      <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p className="text-muted">Please select an active vehicle from the Garage Dashboard.</p>
      </div>
    );
  }

  return (
    <div className="page-wrapper" style={{ height: '100%', display: 'flex', flexDirection: 'column', paddingBottom: 0 }}>
      <div className="page-header" style={{ marginBottom: '1rem' }}>
        <div>
          <h1 className="page-title text-gradient">3D Customisation</h1>
          <p className="page-subtitle">Personalizing <strong>{activeVehicle.name}</strong></p>
        </div>
      </div>
      
      <div style={{ flex: 1, display: 'flex', gap: '1rem', overflow: 'hidden' }}>
        {/* 3D Canvas Area */}
        <div className="card glass-panel" style={{ flex: 2, padding: 0, overflow: 'hidden', position: 'relative' }}>
          <ThreeDViewer 
            modelUrl={activeVehicle.modelUrl} 
            activeAccessories={activeVehicle.activeAccessories} 
          />
          <div style={{ position: 'absolute', top: '16px', left: '16px', background: 'var(--glass-bg)', padding: '8px 12px', borderRadius: '20px', fontSize: '12px', backdropFilter: 'var(--glass-blur)' }}>
            Drag to Rotate • Scroll to Zoom
          </div>
        </div>

        {/* Accessories Panel */}
        <div className="card glass-panel" style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '18px' }}>Available Accessories</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {AVAILABLE_ACCESSORIES.map(acc => {
              const isMounted = activeVehicle.activeAccessories.includes(acc.id);
              return (
                <div key={acc.id} style={{ 
                  background: 'var(--bg-surface)', 
                  padding: '16px', 
                  borderRadius: '12px',
                  border: isMounted ? '1px solid var(--primary)' : '1px solid transparent',
                  transition: 'var(--transition-normal)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <h4 style={{ fontWeight: 600 }}>{acc.name}</h4>
                    <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{acc.price}</span>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                    {acc.type}
                  </div>
                  <button 
                    className={`btn ${isMounted ? 'btn-secondary' : 'btn-primary'}`} 
                    style={{ width: '100%', padding: '8px' }}
                    onClick={() => toggleAccessory(activeVehicle.id, acc.id)}
                  >
                    {isMounted ? 'Unmount' : 'Mount'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
