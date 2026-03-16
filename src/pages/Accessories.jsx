import React from 'react';
import useGarageStore from '../store';

export default function Accessories() {
  const { passiveGears } = useGarageStore();

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Passive Gears</h1>
          <p className="page-subtitle">Helmets, riding jackets, boots, and raincoats</p>
        </div>
        <button className="btn btn-primary">+ Add Gear</button>
      </div>
      <div className="grid-4" style={{ marginTop: '2rem' }}>
        <div className="card glass-panel">
          <h3>Helmets</h3>
          <ul style={{ marginTop: '1rem', listStyle: 'none' }}>
            {passiveGears.helmets.map(g => (
              <li key={g.id} style={{ padding: '8px', background: 'var(--bg-surface)', marginBottom: '8px', borderRadius: '8px' }}>
                {g.name}
              </li>
            ))}
            {passiveGears.helmets.length === 0 && <li className="text-muted">None added.</li>}
          </ul>
        </div>
        <div className="card glass-panel">
          <h3>Riding Jackets</h3>
          <ul style={{ marginTop: '1rem', listStyle: 'none' }}>
            {passiveGears.jackets.map(g => (
              <li key={g.id} style={{ padding: '8px', background: 'var(--bg-surface)', marginBottom: '8px', borderRadius: '8px' }}>
                {g.name}
              </li>
            ))}
            {passiveGears.jackets.length === 0 && <li className="text-muted">None added.</li>}
          </ul>
        </div>
        <div className="card glass-panel">
          <h3>Boots</h3>
          <ul style={{ marginTop: '1rem', listStyle: 'none' }}>
            {passiveGears.boots.map(g => (
              <li key={g.id} style={{ padding: '8px', background: 'var(--bg-surface)', marginBottom: '8px', borderRadius: '8px' }}>
                {g.name}
              </li>
            ))}
            {passiveGears.boots.length === 0 && <li className="text-muted">None added.</li>}
          </ul>
        </div>
        <div className="card glass-panel">
          <h3>Raincoats</h3>
          <ul style={{ marginTop: '1rem', listStyle: 'none' }}>
            {passiveGears.raincoats.map(g => (
              <li key={g.id} style={{ padding: '8px', background: 'var(--bg-surface)', marginBottom: '8px', borderRadius: '8px' }}>
                {g.name}
              </li>
            ))}
            {passiveGears.raincoats.length === 0 && <li className="text-muted">None added.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
