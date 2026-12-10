import React, { useMemo, useState } from 'react';
import { useAppData } from '../../context/AppContext';
import StatusBadge from '../../components/StatusBadge';

const DUMMY_TEACHERS = [
  { id: 'T-D1', fullName: 'Asha Verma', email: 'asha.verma@example.com', mobile: '9876543210', subjects: ['Math', 'Physics'], teachingMode: 'Online', paymentStatus: 'Paid', status: 'Active' },
  { id: 'T-D2', fullName: 'Rahul Mehta', email: 'rahul.mehta@example.com', mobile: '9876500002', subjects: ['Chemistry'], teachingMode: 'Offline', paymentStatus: 'Pending', status: 'Active' },
  { id: 'T-D3', fullName: 'Neha Kapoor', email: 'neha.kapoor@example.com', mobile: '9876500003', subjects: ['English', 'Hindi'], teachingMode: 'Both', paymentStatus: 'Paid', status: 'Inactive' },
];

export default function AdminTeachers() {
  const { teachers, updateTeacher } = useAppData();
  const [q, setQ] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');

  // TODO: fetch from backend via api.fetchTeachers()
  const data = (teachers && teachers.length ? teachers : DUMMY_TEACHERS);

  const filtered = useMemo(() => {
    return data.filter(t => {
      const text = `${t.id || ''} ${t.fullName || ''} ${t.email || ''} ${t.mobile || ''} ${(t.subjects || []).join(' ')}`.toLowerCase();
      const matchesQ = !q || text.includes(q.toLowerCase());
      const matchesP = !paymentFilter || t.paymentStatus === paymentFilter;
      return matchesQ && matchesP;
    });
  }, [data, q, paymentFilter]);

  return (
    <div>
      <span className="eyebrow">Admin Portal</span>
      <h1 style={{ marginTop: 8, color: 'var(--navy)', fontSize: '1.4rem' }}>Teacher Registrations</h1>
      <div className="card" style={{ padding: 12, marginBottom: 12, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        <input className="input-control" style={{ maxWidth: 280 }} placeholder="Search..." value={q} onChange={(e)=>setQ(e.target.value)} />
        <select className="select-control" style={{ maxWidth: 200 }} value={paymentFilter} onChange={(e)=>setPaymentFilter(e.target.value)}>
          <option value="">All payments</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
        </select>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Mobile</th><th>Subjects</th><th>Mode</th><th>Payment</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.fullName}</td>
                <td>{t.email}</td>
                <td>{t.mobile}</td>
                <td>{(t.subjects || []).join(', ')}</td>
                <td>{t.teachingMode || '—'}</td>
                <td><StatusBadge status={t.paymentStatus} /></td>
                <td><StatusBadge status={t.status} /></td>
                <td>
                  <button className="btn btn-secondary" style={{ padding: '6px 10px', fontSize: 12 }} onClick={()=>{
                    if (typeof updateTeacher === 'function' && teachers?.some(x => x.id === t.id)) {
                      updateTeacher(t.id, { status: t.status === 'Active' ? 'Inactive' : 'Active' });
                    } else {
                      alert(`Demo record: ${t.fullName}`);
                    }
                  }}>{t.status === 'Active' ? 'Deactivate' : 'Activate'}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!filtered.length ? <p style={{ color: '#60708d', fontSize: 13 }}>No records found.</p> : null}
    </div>
  );
}
