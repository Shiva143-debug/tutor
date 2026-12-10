import React, { useMemo, useState } from 'react';
import { useAppData } from '../../context/AppContext';
import StatusBadge from '../../components/StatusBadge';
import { formatCurrency } from '../../utils/storage';

export default function AdminPayments() {
  const { payments } = useAppData();
  const [q, setQ] = useState('');

  const filtered = useMemo(() => payments.filter(p =>
    `${p.id} ${p.regId} ${p.name} ${p.userType}`.toLowerCase().includes(q.toLowerCase())
  ), [payments, q]);

  return (
    <div>
      <h1 style={{ marginTop: 0, color: 'var(--navy)' }}>Payments</h1>
      <div className="card" style={{ padding: 16, marginBottom: 16 }}>
        <input className="input-control" style={{ maxWidth: 320 }} placeholder="Search transaction/name/registration ID" value={q} onChange={(e)=>setQ(e.target.value)} />
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Transaction ID</th><th>Registration ID</th><th>Name</th><th>User Type</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td><td>{p.regId}</td><td>{p.name}</td><td>{p.userType}</td>
                <td>{formatCurrency(p.amount)}</td><td>{p.method}</td>
                <td><StatusBadge status={p.status} /></td>
                <td>{new Date(p.date).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
