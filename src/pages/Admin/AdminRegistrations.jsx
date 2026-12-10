import React from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppContext';
import StatusBadge from '../../components/StatusBadge';
import { formatCurrency } from '../../utils/storage';

export default function AdminRegistrations() {
  const { teachers, students, payments } = useAppData();

  return (
    <div>
      <h1 style={{ marginTop: 0, color: 'var(--navy)', fontFamily: '"Playfair Display", Georgia, serif' }}>Enrollment & Fee Registrations</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16, marginBottom: 20 }}>
        {[['Total Registrations', teachers.length + students.length], ['Total Teachers', teachers.length], ['Total Students', students.length], ['Total Fee Collection', formatCurrency(payments.filter(p=>p.status==='Success').reduce((s,p)=>s+Number(p.amount||0),0))]].map(([label, val]) => (
          <div key={label} className="card" style={{ padding: 18 }}>
            <div style={{ color: '#6b7688', fontSize: 13 }}>{label}</div>
            <div style={{ color: 'var(--navy)', fontSize: 26, fontWeight: 600, marginTop: 6 }}>{val}</div>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding: 18 }}>
        <h3 style={{ marginTop: 0, fontFamily: '"Playfair Display", Georgia, serif', color: 'var(--navy)' }}>All Registrations</h3>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>ID</th><th>Name</th><th>Email/Mobile</th><th>Type</th><th>Details</th><th>Payment</th><th>Status</th></tr></thead>
            <tbody>
              {teachers.map(t => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.fullName}</td>
                  <td>{t.email}<br/>{t.mobile}</td>
                  <td>Teacher</td>
                  <td>{(t.subjects||[]).join(', ')}</td>
                  <td><StatusBadge status={t.paymentStatus} /></td>
                  <td><StatusBadge status={t.status} /></td>
                </tr>
              ))}
              {students.map(s => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.studentName}</td>
                  <td>{s.email}<br/>{s.mobile}</td>
                  <td>Student</td>
                  <td>{s.currentClass} • {(s.subjects||[]).join(', ')}</td>
                  <td><StatusBadge status={s.paymentStatus} /></td>
                  <td><StatusBadge status={s.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!teachers.length && !students.length ? <p style={{ color: '#6b7688' }}>No registrations yet.</p> : null}
        <p style={{ marginTop: 12, color: '#6b7688', fontSize: 13 }}>Use Teachers/Students tabs in sidebar for detailed management.</p>
      </div>
    </div>
  );
}
