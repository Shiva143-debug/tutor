import React, { useMemo, useState } from 'react';
import { useAppData } from '../../context/AppContext';
import StatusBadge from '../../components/StatusBadge';

const DUMMY_STUDENTS = [
  { id: 'S-D1', studentName: 'Rohan Mehta', parentName: 'Pooja Mehta', email: 'pooja@example.com', mobile: '9876501234', currentClass: 'Class 10', subjects: ['Math', 'Science'], teachingMode: 'Both', paymentStatus: 'Paid', status: 'Active' },
  { id: 'S-D2', studentName: 'Ananya Singh', parentName: 'Rakesh Singh', email: 'rakesh@example.com', mobile: '9876502222', currentClass: 'Class 8', subjects: ['English'], teachingMode: 'Online', paymentStatus: 'Pending', status: 'Active' },
];

export default function AdminStudents() {
  const { students, updateStudent } = useAppData();
  const [q, setQ] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');

  // TODO: fetch from backend via api.fetchStudents()
  const data = (students && students.length ? students : DUMMY_STUDENTS);

  const filtered = useMemo(() => {
    return data.filter(s => {
      const text = `${s.id || ''} ${s.studentName || ''} ${s.parentName || ''} ${s.email || ''} ${s.mobile || ''} ${s.currentClass || ''}`.toLowerCase();
      const matchesQ = !q || text.includes(q.toLowerCase());
      const matchesP = !paymentFilter || s.paymentStatus === paymentFilter;
      return matchesQ && matchesP;
    });
  }, [data, q, paymentFilter]);

  return (
    <div>
      <span className="eyebrow">Admin Portal</span>
      <h1 style={{ marginTop: 8, color: 'var(--navy)', fontSize: '1.4rem' }}>Student Registrations</h1>
      <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>After payment, tutor details can be shared to students (backend/matching later).</p>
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
          <thead><tr><th>ID</th><th>Student</th><th>Parent</th><th>Class</th><th>Subjects</th><th>Mode</th><th>Payment</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.studentName}</td>
                <td>{s.parentName}</td>
                <td>{s.currentClass}</td>
                <td>{(s.subjects || []).join(', ')}</td>
                <td>{s.teachingMode || '—'}</td>
                <td><StatusBadge status={s.paymentStatus} /></td>
                <td><StatusBadge status={s.status} /></td>
                <td>
                  <button className="btn btn-secondary" style={{ padding: '6px 10px', fontSize: 12 }} onClick={()=>{
                    if (typeof updateStudent === 'function' && students?.some(x => x.id === s.id)) {
                      updateStudent(s.id, { status: s.status === 'Active' ? 'Inactive' : 'Active' });
                    } else {
                      alert('Demo: after payment, show matched tutor details here (backend later).');
                    }
                  }}>{s.status === 'Active' ? 'Deactivate' : 'Activate'}</button>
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
