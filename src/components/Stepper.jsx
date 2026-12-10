import React from 'react';

export default function Stepper({ steps, current }) {
  return (
    <div className="app-stepper">
      {steps.map((label, idx) => {
        const n = idx + 1;
        const active = n === current;
        const done = n < current;
        return (
          <div className="app-step" key={label}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%', display: 'grid', placeItems: 'center',
              fontSize: 12, fontWeight: 700,
              background: done || active ? 'var(--indigo)' : '#d9e1ef',
              color: done || active ? '#fff' : '#4d5f7f'
            }}>{n}</div>
            <span className={active ? 'active' : ''}>{label}</span>
            {idx < steps.length - 1 ? <span className="step-arrow">→</span> : null}
          </div>
        );
      })}
    </div>
  );
}
