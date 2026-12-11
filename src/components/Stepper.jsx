import React from 'react';

export default function Stepper({ steps, current }) {
  const progress = Math.min(100, Math.max(0, (current / Math.max(steps.length, 1)) * 100));

  return (
    <div className="app-stepper">
      {steps.map((label, idx) => {
        const n = idx + 1;
        const active = n === current;
        const done = n < current;
        return (
          <React.Fragment key={label}>
            <div className={`app-step ${active ? 'is-active' : ''} ${done ? 'is-done' : ''}`}>
              <span className="app-step-index">{done ? '✓' : n}</span>
              <span className="app-step-label">{label}</span>
            </div>
            {idx < steps.length - 1 ? <span className={`step-arrow ${done ? 'is-done' : ''}`}>→</span> : null}
          </React.Fragment>
        );
      })}
      <span className="app-stepper-track" aria-hidden="true">
        <span className="app-stepper-fill" style={{ width: `${progress}%` }} />
      </span>
    </div>
  );
}
