import React, { useState } from 'react';
import useGarageStore, { calculateServiceStatus } from '../store';
import { AlertTriangle, CheckCircle, Clock, TrendingUp, Settings } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Maintenance() {
  const { vehicles, activeVehicleId, logService, logPeriodicStats, updateTrackingPreference } = useGarageStore();
  const activeVehicle = vehicles.find(v => v.id === activeVehicleId);

  const [showLogModal, setShowLogModal] = useState(false);
  const [logConsumable, setLogConsumable] = useState('');
  const [logOdo, setLogOdo] = useState('');
  const [customName, setCustomName] = useState('');
  const [customInterval, setCustomInterval] = useState('10000');

  // State for Periodic Stats Modal
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [newOdo, setNewOdo] = useState('');
  const [newFuel, setNewFuel] = useState('');

  if (!activeVehicle) {
    return (
      <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <p className="text-muted">Please select an active vehicle from the Garage Dashboard.</p>
      </div>
    );
  }

  const { maintenance } = activeVehicle;
  const currentOdo = maintenance.kilometers;

  const handleLogService = () => {
    if (!logConsumable || !logOdo) return;
    if (logConsumable === 'custom' && !customName.trim()) {
      alert("Please enter a name for the custom service.");
      return;
    }
    
    const odoNum = Number(logOdo);
    if (odoNum < currentOdo && odoNum > currentOdo + 1000) {
      alert("Please enter a valid actual odometer reading.");
      return;
    }
    
    logService(activeVehicle.id, {
      consumableId: logConsumable !== 'custom' ? logConsumable : undefined,
      isCustom: logConsumable === 'custom',
      customName,
      customInterval: Number(customInterval),
      odometer: odoNum,
      notes: 'Standard Replacement'
    });
    
    setShowLogModal(false);
    setLogConsumable('');
    setLogOdo('');
    setCustomName('');
    setCustomInterval('10000');
  };

  const openLogModalFor = (cId) => {
    setLogConsumable(cId);
    setLogOdo(currentOdo);
    setShowLogModal(true);
  };

  const handleLogPeriodicStats = () => {
    if (!newOdo || !newFuel) return;
    const oNum = Number(newOdo);
    if (oNum < currentOdo) {
      alert("Odometer cannot be less than current.");
      return;
    }
    logPeriodicStats(activeVehicle.id, newOdo, newFuel);
    setShowStatsModal(false);
  };

  // Check if overdue for a stat update
  const isTrackingDue = () => {
    if (!maintenance.lastTrackedDate || maintenance.trackingInterval === 'never') return false;
    
    const lastDate = new Date(maintenance.lastTrackedDate).getTime();
    const now = Date.now();
    const diffDays = (now - lastDate) / (1000 * 60 * 60 * 24);

    if (maintenance.trackingInterval === 'daily' && diffDays >= 1) return true;
    if (maintenance.trackingInterval === 'weekly' && diffDays >= 7) return true;
    if (maintenance.trackingInterval === 'monthly' && diffDays >= 30) return true;
    
    return false;
  };

  const dueForUpdate = isTrackingDue();

  // Prepare chart data
  const chartData = (maintenance.statsHistory || []).map(entry => ({
    date: new Date(entry.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    fuelEconomy: entry.fuelEconomy
  }));

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Maintenance Tracker</h1>
          <p className="page-subtitle">Log services, stats, and monitor health for <strong>{activeVehicle.name}</strong></p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-secondary" onClick={() => { setNewOdo(currentOdo); setNewFuel(maintenance.fuelEconomy); setShowStatsModal(true); }}>Update Stats</button>
          <button className="btn btn-primary" onClick={() => { setLogOdo(currentOdo); setShowLogModal(true); }}>+ Log Service</button>
        </div>
      </div>

      {dueForUpdate && (
        <div style={{ background: 'rgba(35, 160, 240, 0.1)', border: '1px solid var(--accent)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <TrendingUp color="var(--accent)" />
            <div>
              <h4 style={{ color: 'var(--accent)', fontWeight: 600 }}>Time to log your stats!</h4>
              <p style={{ fontSize: '13px', color: 'var(--text-main)', opacity: 0.8 }}>You have your tracking interval set to <strong>{maintenance.trackingInterval}</strong>. Logging frequently keeps your fuel economy chart accurate.</p>
            </div>
          </div>
          <button className="btn btn-primary" style={{ background: 'var(--accent)', boxShadow: 'none' }} onClick={() => { setNewOdo(currentOdo); setNewFuel(maintenance.fuelEconomy); setShowStatsModal(true); }}>Log Now</button>
        </div>
      )}
      
      <div className="grid-3" style={{ marginBottom: '2rem' }}>
         <div className="card" style={{ background: 'var(--primary-gradient)', border: 'none' }}>
            <h3 style={{ color: 'white', opacity: 0.9 }}>Total Odometer</h3>
            <div style={{ fontSize: '32px', fontWeight: '800', marginTop: '8px', color: 'white' }}>
              {currentOdo.toLocaleString()} <span style={{ fontSize: '16px', opacity: 0.8 }}>km</span>
            </div>
         </div>
         <div className="card" style={{ background: 'var(--bg-surface-elevated)' }}>
            <h3 className="text-muted">Avg Fuel Economy</h3>
            <div style={{ fontSize: '32px', fontWeight: '800', marginTop: '8px' }}>
              {maintenance.fuelEconomy} <span style={{ fontSize: '16px', opacity: 0.5 }}>kmpl</span>
            </div>
         </div>
         <div className="card glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
               <h3 className="text-muted" style={{ fontSize: '14px' }}>Fuel Economy Trend</h3>
               <select 
                 className="form-input" 
                 style={{ padding: '2px 8px', fontSize: '11px', height: 'auto', width: 'auto' }}
                 value={maintenance.trackingInterval}
                 onChange={(e) => updateTrackingPreference(activeVehicle.id, e.target.value)}
               >
                 <option value="daily">Daily Track</option>
                 <option value="weekly">Weekly Track</option>
                 <option value="monthly">Monthly Track</option>
                 <option value="never">Don't Track</option>
               </select>
            </div>
            <div style={{ flex: 1, minHeight: '80px', width: '100%', marginLeft: '-16px' }}>
               {chartData.length > 0 ? (
                 <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <Tooltip contentStyle={{ background: 'var(--bg-surface-elevated)', border: 'none', borderRadius: '8px', color: 'white' }} itemStyle={{ color: 'var(--accent)' }} />
                      <Line type="monotone" dataKey="fuelEconomy" stroke="var(--accent)" strokeWidth={3} dot={{ r: 4, fill: 'var(--accent)' }} activeDot={{ r: 6 }} />
                    </LineChart>
                 </ResponsiveContainer>
               ) : (
                 <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: 'var(--text-muted)' }}>
                   No history yet. Update stats to generate chart.
                 </div>
               )}
            </div>
         </div>
      </div>

      <div className="card glass-panel" style={{ position: 'relative' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Consumables Health</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
          {maintenance.consumables?.map((c) => {
            const status = calculateServiceStatus(currentOdo, c.lastServicedKm, c.intervalKm);
            const kmSinceService = currentOdo - c.lastServicedKm;
            const remaining = c.intervalKm - kmSinceService;
            
            const isGood = status === 'Good';
            const isWarning = status === 'Needs Check';
            const isOverdue = status === 'Overdue';

            return (
              <div key={c.id} style={{ display: 'flex', flexDirection: 'column', padding: '16px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-md)', border: `1px solid ${isOverdue ? 'var(--danger)' : isWarning ? 'var(--warning)' : 'var(--glass-border)'}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h4 style={{ fontSize: '16px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
                     {isGood && <CheckCircle size={16} color="var(--success)" />}
                     {isWarning && <Clock size={16} color="var(--warning)" />}
                     {isOverdue && <AlertTriangle size={16} color="var(--danger)" />}
                     {c.name}
                  </h4>
                  <div style={{ 
                    padding: '4px 10px', 
                    borderRadius: '12px', 
                    fontSize: '11px', 
                    fontWeight: '700',
                    background: isGood ? 'rgba(34, 197, 94, 0.1)' : isWarning ? 'rgba(234, 179, 8, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: isGood ? 'var(--success)' : isWarning ? 'var(--warning)' : 'var(--danger)'
                  }}>
                    {status}
                  </div>
                </div>
                
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '4px' }}>
                  Last replaced at: <strong>{c.lastServicedKm.toLocaleString()} km</strong>
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                  {remaining > 0 ? `Due in ${remaining.toLocaleString()} km` : `Overdue by ${Math.abs(remaining).toLocaleString()} km`}
                </div>
                
                {/* Progress bar to visualize life left */}
                <div style={{ width: '100%', height: '6px', background: 'rgba(0,0,0,0.3)', borderRadius: '3px', marginBottom: '16px', overflow: 'hidden' }}>
                    <div style={{ 
                      height: '100%', 
                      width: `${Math.max(0, Math.min(100, (kmSinceService / c.intervalKm) * 100))}%`,
                      background: isOverdue ? 'var(--danger)' : isWarning ? 'var(--warning)' : 'var(--success)',
                      transition: 'width 0.3s ease'
                    }} />
                </div>

                <button 
                  className="btn btn-secondary" 
                  style={{ width: '100%', padding: '6px', fontSize: '12px' }}
                  onClick={() => openLogModalFor(c.id)}
                >
                  Log Replacement
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {showLogModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
           <div className="card glass-panel" style={{ width: '400px', padding: '24px' }}>
             <h3 style={{ marginBottom: '16px' }}>Log Service</h3>
             
             <div className="form-group">
                <label className="form-label">Component</label>
                <select className="form-input" value={logConsumable} onChange={e => {
                  setLogConsumable(e.target.value);
                  if (e.target.value === 'custom') {
                    setCustomName('');
                    setCustomInterval('10000');
                  }
                }}>
                  <option value="" disabled>Select Component</option>
                  {maintenance.consumables?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  <option value="custom">+ Add Custom Service</option>
                </select>
             </div>
             
             {logConsumable === 'custom' && (
               <>
                 <div className="form-group">
                    <label className="form-label">Custom Service Name</label>
                    <input type="text" className="form-input" placeholder="e.g. Battery Replacement" value={customName} onChange={e => setCustomName(e.target.value)} />
                 </div>
                 <div className="form-group">
                    <label className="form-label">Replacement Interval (km)</label>
                    <input type="number" className="form-input" value={customInterval} onChange={e => setCustomInterval(e.target.value)} />
                 </div>
               </>
             )}
             
             <div className="form-group">
                <label className="form-label">Odometer at Service (km)</label>
                <input type="number" className="form-input" value={logOdo} onChange={e => setLogOdo(e.target.value)} />
             </div>

             <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '24px' }}>
                <button className="btn btn-secondary" onClick={() => setShowLogModal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleLogService}>Save Log</button>
             </div>
           </div>
        </div>
      )}

      {showStatsModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
           <div className="card glass-panel" style={{ width: '400px', padding: '24px' }}>
             <h3 style={{ marginBottom: '16px' }}>Update Vehicle Stats</h3>
             
             <div className="form-group">
                <label className="form-label">Current Odometer (km)</label>
                <input type="number" className="form-input" value={newOdo} onChange={e => setNewOdo(e.target.value)} />
             </div>
             
             <div className="form-group">
                <label className="form-label">Calculated Fuel Economy (km/l)</label>
                <input type="number" className="form-input" value={newFuel} onChange={e => setNewFuel(e.target.value)} />
             </div>

             <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '24px' }}>
                <button className="btn btn-secondary" onClick={() => setShowStatsModal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleLogPeriodicStats}>Save Stats</button>
             </div>
           </div>
        </div>
      )}
    </div>
  );
}
