import React, { useState } from 'react';
import { useAppData } from '../../context/AppContext';
import { SUBJECTS, CLASSES } from '../../utils/constants';
import Button from '../../components/Button';

function SimpleListManager({ title, items }) {
  return (
    <div className="card" style={{ padding: 18 }}>
      <h3 style={{ marginTop: 0, color: 'var(--navy)' }}>{title}</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {items.map((x) => <span key={x} className="badge info">{x}</span>)}
      </div>
      <p style={{ color: '#60708d', marginBottom: 0, marginTop: 12 }}>Managed from configuration/constants in current setup.</p>
    </div>
  );
}

export default function AdminSettingsPages() {
  const { settings, saveSettings } = useAppData();
  const [teacherFee, setTeacherFee] = useState(settings.teacherFee);
  const [studentFee, setStudentFee] = useState(settings.studentFee);

  const saveFees = () => {
    saveSettings({ teacherFee: Number(teacherFee) || 0, studentFee: Number(studentFee) || 0 });
    alert('Fees updated.');
  };

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div className="card" style={{ padding: 18 }}>
        <h2 style={{ marginTop: 0, color: 'var(--navy)' }}>Fee Management</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
          <label className="input-group"><span className="input-label">Teacher Registration Fee (₹)</span><input className="input-control" type="number" value={teacherFee} onChange={(e)=>setTeacherFee(e.target.value)} /></label>
          <label className="input-group"><span className="input-label">Student Registration Fee (₹)</span><input className="input-control" type="number" value={studentFee} onChange={(e)=>setStudentFee(e.target.value)} /></label>
        </div>
        <Button onClick={saveFees}>Save Fees</Button>
      </div>
      <SimpleListManager title="Subjects Management" items={SUBJECTS} />
      <SimpleListManager title="Classes Management" items={CLASSES} />
    </div>
  );
}
