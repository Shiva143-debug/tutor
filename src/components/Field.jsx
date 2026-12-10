import React from 'react';

export default function Field({ label, required, error, children }) {
  return (
    <label className="input-group">
      <span className="input-label">{label}{required ? <span className="req"> *</span> : null}</span>
      {children}
      {error ? <span className="input-error">{error}</span> : null}
    </label>
  );
}
