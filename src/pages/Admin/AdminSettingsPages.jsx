import { useState } from 'react';
import { useAppData } from '../../context/AppContext';
import { SUBJECTS, CLASSES } from '../../utils/constants';
import Button from '../../components/Button';

function SimpleListManager({ title, icon, items, note }) {
  return (
    <div className="admin-setting-card">
      <h3><i className={icon} /> {title}</h3>
      <div className="admin-chip-list">
        {items.map((item) => <span key={item}>{item}</span>)}
      </div>
      <p>{note}</p>
    </div>
  );
}

export default function AdminSettingsPages() {
  const { settings, saveSettings } = useAppData();
  const [teacherFee, setTeacherFee] = useState(settings.teacherFee);
  const [studentFee, setStudentFee] = useState(settings.studentFee);
  const [saved, setSaved] = useState(false);

  const saveFees = () => {
    saveSettings({ teacherFee: Number(teacherFee) || 0, studentFee: Number(studentFee) || 0 });
    setSaved(true);
  };

  return (
    <div className="admin-console">
      <div className="console-heading">
        <div>
          <span className="console-kicker">Platform configuration</span>
          <h1>Fees &amp; Settings</h1>
          <p>Manage registration fees and the academic options available during enrollment.</p>
        </div>
      </div>

      <div className="admin-setting-grid">
        <div className="admin-setting-card">
          <h3><i className="pi pi-wallet" /> Fee Management</h3>
          <div className="form-grid">
            <label className="input-group">
              <span className="input-label">Teacher Registration Fee (₹)</span>
              <input className="input-control" type="number" min="0" value={teacherFee} onChange={(e) => { setTeacherFee(e.target.value); setSaved(false); }} />
            </label>
            <label className="input-group">
              <span className="input-label">Student Registration Fee (₹)</span>
              <input className="input-control" type="number" min="0" value={studentFee} onChange={(e) => { setStudentFee(e.target.value); setSaved(false); }} />
            </label>
          </div>
          <Button onClick={saveFees}><i className="pi pi-save" /> Save Fees</Button>
          {saved ? <p style={{ color: 'var(--adm-success)' }}><i className="pi pi-check-circle" /> Fees updated successfully.</p> : null}
        </div>

        <SimpleListManager
          title="Subjects Management"
          icon="pi pi-book"
          items={SUBJECTS}
          note="Subjects are managed through the shared configuration used by both enrollment forms."
        />
        <SimpleListManager
          title="Classes Management"
          icon="pi pi-graduation-cap"
          items={CLASSES}
          note="Class options are managed through the shared configuration used by both enrollment forms."
        />
      </div>
    </div>
  );
}
