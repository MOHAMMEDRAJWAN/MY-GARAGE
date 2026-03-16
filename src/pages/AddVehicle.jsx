import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useGarageStore from '../store';
import { ArrowLeft, ArrowRight, Save, Upload } from 'lucide-react';

const STANDARD_CONSUMABLES = [
  { name: 'Engine Oil', defaultInterval: 5000 },
  { name: 'Brake Oil', defaultInterval: 10000 },
  { name: 'Brake Pads', defaultInterval: 8000 },
  { name: 'Clutch Cable', defaultInterval: 15000 },
  { name: 'Air Filter', defaultInterval: 12000 },
  { name: 'Chain Lubrication', defaultInterval: 500 },
  { name: 'Tyres', defaultInterval: 25000 },
];

export default function AddVehicle() {
  const navigate = useNavigate();
  const { addVehicle } = useGarageStore();
  const [step, setStep] = useState(1);
  
  // Step 1 State
  const [name, setName] = useState('');
  const [type, setType] = useState('bike');
  const [imageFile, setImageFile] = useState(null);
  const [modelFile, setModelFile] = useState(null);
  
  // Step 2 State
  const [odometer, setOdometer] = useState(0);
  const [fuelEconomy, setFuelEconomy] = useState(0);
  const [consumables, setConsumables] = useState(
    STANDARD_CONSUMABLES.map((c, i) => ({
      id: 'c' + Date.now() + i,
      name: c.name,
      lastServicedKm: 0,
      intervalKm: c.defaultInterval
    }))
  );

  const handleNext = () => {
    if (name.trim() === '') {
      alert("Please enter a vehicle name");
      return;
    }
    setStep(2);
  };

  const handleConsumableChange = (id, field, value) => {
    setConsumables(prev => prev.map(c => c.id === id ? { ...c, [field]: Number(value) } : c));
  };

  const handleSubmit = () => {
    // We would normally handle file uploads to a server here.
    // For local mockup, if files exist we might use URL.createObjectURL
    const imageUrl = imageFile ? URL.createObjectURL(imageFile) : null;
    const modelUrl = modelFile ? URL.createObjectURL(modelFile) : '/models/bike_base.glb';

    const newVehicle = {
      name,
      type,
      imageUrl,
      modelUrl,
      maintenance: {
        kilometers: Number(odometer),
        fuelEconomy: Number(fuelEconomy),
        consumables,
        history: []
      }
    };

    addVehicle(newVehicle);
    navigate('/maintenance'); // Redirect to maintenance tab straight after adding
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title text-gradient">Add New Vehicle</h1>
          <p className="page-subtitle">Setup your ride and its maintenance baseline</p>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate('/garage')}>
          <ArrowLeft size={16} /> Back to Garage
        </button>
      </div>

      <div className="card glass-panel" style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Progress indicators */}
        <div style={{ display: 'flex', marginBottom: '2rem', gap: '1rem' }}>
           <div style={{ flex: 1, padding: '12px', textAlign: 'center', background: step >= 1 ? 'var(--primary-glow)' : 'var(--bg-surface)', borderBottom: step >= 1 ? '2px solid var(--primary)' : '2px solid transparent', borderRadius: '8px 8px 0 0', transition: 'var(--transition-normal)' }}>
              1. Basic Details
           </div>
           <div style={{ flex: 1, padding: '12px', textAlign: 'center', background: step >= 2 ? 'var(--primary-glow)' : 'var(--bg-surface)', borderBottom: step >= 2 ? '2px solid var(--primary)' : '2px solid transparent', borderRadius: '8px 8px 0 0', transition: 'var(--transition-normal)' }}>
              2. Maintenance Baseline
           </div>
        </div>

        {step === 1 && (
          <div className="form-section">
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Vehicle Name / Model</label>
                <input type="text" className="form-input" placeholder="e.g. Royal Enfield Interceptor 650" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Vehicle Type</label>
                <select className="form-input" value={type} onChange={e => setType(e.target.value)}>
                  <option value="bike">Motorcycle</option>
                  <option value="car">Car</option>
                  <option value="scooter">Scooter</option>
                </select>
              </div>
            </div>

            <div className="grid-2" style={{ marginTop: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Vehicle Image (Optional)</label>
                <div style={{ border: '2px dashed var(--glass-border)', padding: '2rem', textAlign: 'center', borderRadius: 'var(--radius-md)', background: 'rgba(0,0,0,0.2)' }}>
                  <Upload size={24} style={{ marginBottom: '8px', color: 'var(--text-muted)' }} />
                  <div style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '1rem' }}>Upload PNG/JPG</div>
                  <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} />
                </div>
              </div>
              
              <div className="form-group">
                <label className="form-label">3D Model File (Optional, .glb/.gltf)</label>
                <div style={{ border: '2px dashed var(--glass-border)', padding: '2rem', textAlign: 'center', borderRadius: 'var(--radius-md)', background: 'rgba(0,0,0,0.2)' }}>
                  <Upload size={24} style={{ marginBottom: '8px', color: 'var(--text-muted)' }} />
                  <div style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '1rem' }}>Upload GLB/GLTF</div>
                  <input type="file" accept=".glb,.gltf" onChange={e => setModelFile(e.target.files[0])} />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
              <button className="btn btn-primary" onClick={handleNext}>
                Next Step <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="form-section">
            <div className="grid-2" style={{ marginBottom: '2rem' }}>
              <div className="form-group">
                <label className="form-label">Current Odometer (km)</label>
                <input type="number" className="form-input" value={odometer} onChange={e => setOdometer(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Estimated Fuel Economy (km/l)</label>
                <input type="number" className="form-input" value={fuelEconomy} onChange={e => setFuelEconomy(e.target.value)} />
              </div>
            </div>

            <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Consumables Baseline</h3>
            <p className="text-muted" style={{ fontSize: '13px', marginBottom: '1.5rem' }}>Set when each component was last replaced/serviced, and how often it should be replaced.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '400px', overflowY: 'auto', paddingRight: '8px' }}>
              {consumables.map(c => (
                <div key={c.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center', background: 'var(--bg-surface)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ width: '150px', fontWeight: 600 }}>{c.name}</div>
                  <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
                    <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Last Serviced At (km)</label>
                    <input type="number" className="form-input" value={c.lastServicedKm} onChange={e => handleConsumableChange(c.id, 'lastServicedKm', e.target.value)} />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
                    <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Service Interval (km)</label>
                    <input type="number" className="form-input" value={c.intervalKm} onChange={e => handleConsumableChange(c.id, 'intervalKm', e.target.value)} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
              <button className="btn btn-secondary" onClick={() => setStep(1)}>
                <ArrowLeft size={16} /> Back
              </button>
              <button className="btn btn-primary" onClick={handleSubmit}>
                <Save size={16} /> Save Vehicle
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
