import React from 'react';

export default function StatusBadge({ status }) {
  const s = String(status || '').toLowerCase();
  if (s === 'paid' || s === 'success' || s === 'active') return <span className="badge success">{status}</span>;
  if (s === 'pending') return <span className="badge warning">{status}</span>;
  if (s === 'failed' || s === 'inactive') return <span className="badge danger">{status}</span>;
  return <span className="badge info">{status || 'N/A'}</span>;
}
