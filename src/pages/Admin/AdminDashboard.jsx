import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppContext';
import { formatCurrency } from '../../utils/storage';
import tutorProfile from '../../assets/tutor-profile.jpg';

export default function AdminDashboard() {
  const { teachers, students, payments, settings, updateTeacher, updateStudent } = useAppData();
  const [tab, setTab] = useState('Teacher');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [selected, setSelected] = useState(null);

  const rows = useMemo(() => {
    const teacherRows = (teachers || []).map((t) => ({
      role: 'Teacher',
      id: t.id,
      name: t.fullName || '—',
      email: t.email || '—',
      secondary: t.mobile || '—',
      subjects: t.subjects || [],
      classRange: t.classesFrom && t.classesTo ? `${t.classesFrom} – ${t.classesTo}` : '—',
      paymentStatus: t.paymentStatus || 'Pending',
      accountStatus: t.status || 'Active',
      fee: settings?.teacherFee || 999,
      raw: t.raw || t,
    }));
    const studentRows = (students || []).map((s) => ({
      role: 'Student',
      id: s.id,
      name: s.studentName || s.fullName || '—',
      email: s.email || '—',
      secondary: s.parentName || s.mobile || '—',
      subjects: s.subjects || [],
      classRange: s.currentClass || '—',
      paymentStatus: s.paymentStatus || 'Pending',
      accountStatus: s.status || 'Active',
      fee: settings?.studentFee || 499,
      raw: s.raw || s,
    }));
    return { Teacher: teacherRows, Student: studentRows };
  }, [teachers, students, settings]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return (rows[tab] || []).filter((row) => {
      const matchesQuery = !query || [row.id, row.name, row.email, row.secondary, row.subjects.join(' ')].join(' ').toLowerCase().includes(query);
      const matchesStatus = !status || row.paymentStatus === status;
      return matchesQuery && matchesStatus;
    });
  }, [rows, tab, search, status]);

  const stats = useMemo(() => {
    const revenue = (payments || []).reduce((sum, p) => p.status === 'Success' ? sum + Number(p.amount || 0) : sum, 0);
    const actionRequired = [...(teachers || []), ...(students || [])].filter((r) => r.paymentStatus === 'Pending' || r.status === 'Pending').length;
    return {
      totalTeachers: (teachers || []).length,
      totalStudents: (students || []).length,
      revenue,
      actionRequired,
    };

  }, [teachers, students, payments]);

  const statusLabel = (value) => value === 'Paid' ? 'Verified' : 'Pending Review';
  const statusClass = (value) => value === 'Paid' ? 'verified' : 'pending';

  const toggleAccount = (row) => {
    const next = row.accountStatus === 'Active' ? 'Inactive' : 'Active';
    if (row.role === 'Teacher') updateTeacher(row.id, { status: next });
    else updateStudent(row.id, { status: next });
    setSelected(null);
  };

  const detailEntries = (raw) => Object.entries(raw || {})
    .filter(([key, value]) => !['id', 'status', 'paymentStatus', 'createdAt', 'raw', 'photoDataUrl'].includes(key) && value !== undefined && value !== null && value !== '')
    .map(([key, value]) => ({
      label: key.replace(/([A-Z])/g, ' $1').replace(/^./, (letter) => letter.toUpperCase()).replace(/_/g, ' '),
      value: Array.isArray(value) ? value.join(', ') : String(value),
    }));

  if (selected) {
    const raw = selected.raw || {};
    const photo = raw.photoDataUrl || tutorProfile;
    return (
      <div className="console-detail-page">
        <div className="console-detail-heading">
          <button onClick={() => setSelected(null)}>← Back to registrations</button>
          <div>
            <span>{selected.role} registration</span>
            <h1>{selected.name}</h1>
          </div>
          <span className={`console-status ${statusClass(selected.paymentStatus)}`}>
            {selected.paymentStatus === 'Paid' ? '✓' : '◷'} {statusLabel(selected.paymentStatus)}
          </span>
        </div>

        <div className="console-detail-layout">
          <aside className="console-detail-profile">
            <div className="console-detail-photo"><img src={photo} alt={`${selected.name} profile`} /></div>
            <span className="console-detail-role">{selected.role}</span>
            <h2>{selected.name}</h2>
            <p>{selected.email}</p>
            <small>Registration ID · {selected.id}</small>
            <div className="console-detail-statuses">
              <span className={selected.accountStatus === 'Active' ? 'active' : 'inactive'}>{selected.accountStatus}</span>
              <span>{selected.paymentStatus}</span>
            </div>
            <button onClick={() => toggleAccount(selected)}>
              {selected.accountStatus === 'Active' ? 'Deactivate account' : 'Activate account'}
            </button>
          </aside>

          <section className="console-detail-card">
            <div className="console-detail-card-head">
              <div><span>Submitted information</span><h2>Complete registration details</h2></div>
              <small>All fields provided by the {selected.role.toLowerCase()}</small>
            </div>
            <div className="console-detail-scroll">
              <div className="console-detail-grid">
                {detailEntries(raw).map((item) => (
                  <div key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-console">
      <div className="console-heading">
        <div>
          <span className="console-kicker">Admin Console Operations</span>
          <h1>Enrollment &amp; Fee Registrations</h1>
          <p>Review, verify, and maintain all submitted teacher applications, student registrations, and fee payments.</p>
        </div>
        <div className="console-heading-actions">
          <Link to="/teacher/register" className="console-action">+ Add Teacher</Link>
          <Link to="/student/register" className="console-action primary">+ Add Student</Link>
        </div>
      </div>

      <div className="console-stats">
        <article className="console-stat">
          <span className="console-stat-icon">♙</span>
          <div><strong>{stats.totalTeachers}</strong><span>Total Teachers</span><small>pending verification</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon">◎</span>
          <div><strong>{stats.totalStudents}</strong><span>Total Students</span><small>awaiting tutor match</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon">▣</span>
          <div><strong>{formatCurrency(stats.revenue)}</strong><span>Fee Revenue (YTD)</span><small>payments settled</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon">▧</span>
          <div><strong>{stats.actionRequired}</strong><span>Action Required</span><small>reviews queued today</small></div>
        </article>
      </div>

      <section className="console-panel">
        <div className="console-tabs">
          <button className={tab === 'Teacher' ? 'active' : ''} onClick={() => setTab('Teacher')}>
            <span>♙</span> Teacher Registrations <b>{rows.Teacher.length}</b>
          </button>
          <button className={tab === 'Student' ? 'active' : ''} onClick={() => setTab('Student')}>
            <span>◎</span> Student Registrations <b>{rows.Student.length}</b>
          </button>
        </div>

        <div className="console-toolbar">
          <label className="console-search">
            <span>⌕</span>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, email, or subject" />
          </label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All Statuses</option>
            <option value="Paid">Verified</option>
            <option value="Pending">Pending Review</option>
          </select>
        </div>

        <div className="console-table-wrap">
          <table className="console-table">
            <thead>
              <tr>
                <th>{tab === 'Teacher' ? 'Teacher' : 'Student'}</th>
                <th>Subjects</th>
                <th>{tab === 'Teacher' ? 'Class Range' : 'Class'}</th>
                <th>Plan &amp; Fee</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={`${row.role}-${row.id}`}>
                  <td>
                    <strong>{row.name}</strong>
                    <small>{row.email}</small>
                    <small>{row.secondary}</small>
                  </td>
                  <td>
                    <div className="subject-chips">
                      {row.subjects.map((subject) => <span key={subject}>{subject}</span>)}
                      {!row.subjects.length ? <span>Not specified</span> : null}
                    </div>
                  </td>
                  <td><span className="class-pill">{row.classRange}</span></td>
                  <td>
                    <strong className="plan-name">Standard Plan</strong>
                    <small className="plan-fee">{formatCurrency(row.fee)} Paid</small>
                  </td>
                  <td>
                    <span className={`console-status ${statusClass(row.paymentStatus)}`}>
                      {row.paymentStatus === 'Paid' ? '✓' : '◷'} {statusLabel(row.paymentStatus)}
                    </span>
                  </td>
                  <td><button className="manage-button" onClick={() => setSelected(row)}>Manage</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!filtered.length ? <p className="console-empty">No registrations match this view.</p> : null}
      </section>

    </div>
  );
}
