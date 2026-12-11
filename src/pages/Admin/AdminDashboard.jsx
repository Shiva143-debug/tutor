import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppContext';
import { formatCurrency } from '../../utils/storage';
import { FIELD_LABELS } from '../../components/fieldLabels';
import MobileRecordList from '../../components/MobileRecordList';
import tutorProfile from '../../assets/tutor-profile.jpg';

const DETAIL_SECTIONS = {
  Student: [
    ['Personal information', ['studentName', 'parentName', 'email', 'studentMobile', 'parentMobile', 'gender', 'dob', 'address', 'city', 'state', 'photoName']],
    ['Academic information', ['currentClass', 'schoolName', 'board']],
    ['Tuition requirements', ['subjects', 'teachingMode', 'preferredTutorLocation', 'days', 'timings', 'notes']],
  ],
  Teacher: [
    ['Personal information', ['fullName', 'email', 'mobile', 'altMobile', 'gender', 'dob', 'address', 'city', 'state']],
    ['Qualifications', ['qualification', 'college', 'specialization', 'experience']],
    ['Teaching preferences', ['subjects', 'board', 'classesFrom', 'classesTo', 'teachingMode', 'languages', 'preferredTeachingLocation', 'days', 'timings', 'feeExpected']],
  ],
};

const labelFromKey = (key) => key.replace(/([A-Z])/g, ' $1').replace(/^./, (letter) => letter.toUpperCase());
const formatValue = (value) => Array.isArray(value) ? value.join(', ') : String(value);

export default function AdminDashboard() {
  const { teachers, students, payments, settings, updateTeacher, updateStudent } = useAppData();
  const [tab, setTab] = useState('Teacher');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [selected, setSelected] = useState(null);
  const [showCards, setShowCards] = useState(false);

  const rows = useMemo(() => {
    const teacherRows = (teachers || []).map((t) => ({
      role: 'Teacher',
      id: t.id,
      name: t.fullName || '—',
      email: t.email || '—',
      secondary: t.mobile || '—',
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
      const matchesQuery = !query || [row.id, row.name, row.email, row.secondary].join(' ').toLowerCase().includes(query);
      const matchesStatus = !status || row.paymentStatus === status;
      return matchesQuery && matchesStatus;
    });
  }, [rows, tab, search, status]);

  const stats = useMemo(() => {
    const revenue = (payments || []).reduce((sum, p) => p.status === 'Success' ? sum + Number(p.amount || 0) : sum, 0);
    const actionRequired = [...(teachers || []), ...(students || [])].filter((r) => r.paymentStatus === 'Pending' || r.status === 'Pending').length;
    return { totalTeachers: (teachers || []).length, totalStudents: (students || []).length, revenue, actionRequired };
  }, [teachers, students, payments]);

  const statusLabel = (value) => value === 'Paid' ? 'Verified' : 'Pending Review';
  const statusClass = (value) => value === 'Paid' ? 'verified' : 'pending';

  const toggleAccount = (row) => {
    const next = row.accountStatus === 'Active' ? 'Inactive' : 'Active';
    if (row.role === 'Teacher') updateTeacher(row.id, { status: next });
    else updateStudent(row.id, { status: next });
    setSelected(null);
  };

  const mobileCards = filtered.map((row) => ({
    id: row.id,
    title: row.name,
    subtitle: `${row.role} · ${row.id}`,
    badge: (
      <span className={`console-status ${statusClass(row.paymentStatus)}`}>
        <i className={row.paymentStatus === 'Paid' ? 'pi pi-check-circle' : 'pi pi-clock'} /> {statusLabel(row.paymentStatus)}
      </span>
    ),
    fields: [
      ['Email', row.email],
      ['Contact', row.secondary],
      [tab === 'Teacher' ? 'Class range' : 'Class', row.classRange],
      ['Registration fee', formatCurrency(row.fee)],
      ['Payment', statusLabel(row.paymentStatus)],
    ],
    actions: <button className="manage-button" onClick={() => setSelected(row)}><i className="pi pi-eye" /> Manage</button>,
  }));

  if (selected) {
    const raw = selected.raw || {};
    const photo = raw.photoDataUrl || tutorProfile;
    const sections = DETAIL_SECTIONS[selected.role] || [];

    return (
      <div className="console-detail-page">
        <div className="console-detail-heading">
          <button className="detail-back" onClick={() => setSelected(null)} aria-label="Back to registrations">
            <i className="pi pi-arrow-left" /> <span className="back-label">Back to registrations</span>
          </button>
          <div className="detail-heading-status">
            <span className={`console-status ${statusClass(selected.paymentStatus)}`}>
              <i className={selected.paymentStatus === 'Paid' ? 'pi pi-check-circle' : 'pi pi-clock'} /> {statusLabel(selected.paymentStatus)}
            </span>
            <small>{selected.email}</small>
          </div>
        </div>

        <div className="console-detail-layout">
          <aside className="console-detail-profile">
            <div className="console-detail-photo"><img src={photo} alt={`${selected.name} profile`} /></div>
            <span className="console-detail-role">{selected.role}</span>
            <h2>{selected.name}</h2>
            <p>{selected.email}</p>
            <small>{selected.secondary}</small>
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
              <small>Every field submitted in the enrollment form</small>
            </div>
            <div className="console-detail-scroll">
              <div className="detail-mobile-identity">
                <span className="console-detail-role">{selected.role}</span>
                <h2>{selected.name}</h2>
                <p>{selected.email}</p>
                <small>{selected.secondary} · {selected.id}</small>
                <div className="console-detail-statuses">
                  <span className={selected.accountStatus === 'Active' ? 'active' : 'inactive'}>{selected.accountStatus}</span>
                  <span>{selected.paymentStatus}</span>
                </div>
                <button onClick={() => toggleAccount(selected)}>
                  {selected.accountStatus === 'Active' ? 'Deactivate account' : 'Activate account'}
                </button>
              </div>
              <div className="detail-sections">
                {sections.map(([title, keys]) => (
                  <section className="detail-section" key={title}>
                    <h3>{title}</h3>
                    <div className="detail-fields">
                      {keys.map((key) => {
                        const value = raw[key];
                        if (value === undefined || value === null || value === '' || (Array.isArray(value) && !value.length)) return null;
                        return (
                          <div className="detail-field" key={key}>
                            <span>{FIELD_LABELS[key] || labelFromKey(key)}</span>
                            <strong>{formatValue(value)}</strong>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ))}
                <section className="detail-section">
                  <h3>Account &amp; payment</h3>
                  <div className="detail-fields">
                    <div className="detail-field"><span>Registration ID</span><strong>{selected.id}</strong></div>
                    <div className="detail-field"><span>Payment status</span><strong>{selected.paymentStatus}</strong></div>
                    <div className="detail-field"><span>Account status</span><strong>{selected.accountStatus}</strong></div>
                    <div className="detail-field"><span>Registration fee</span><strong>{formatCurrency(selected.fee)}</strong></div>
                  </div>
                </section>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className={`admin-console ${showCards ? 'showing-cards' : ''}`}>
      <div className="console-heading">
        <div>
          <span className="console-kicker">Admin Console Operations</span>
          <h1>Enrollment &amp; Fee Registrations</h1>
          <p>Review, verify, and maintain all submitted teacher applications, student registrations, and fee payments.</p>
        </div>
        <div className="console-heading-actions">
          <Link to="/teacher/register" className="console-action"><i className="pi pi-user-plus" /> Add Teacher</Link>
          <Link to="/student/register" className="console-action primary"><i className="pi pi-plus" /> Add Student</Link>
          <button className="console-action mobile-records-toggle" onClick={() => setShowCards((value) => !value)}>
            <i className={showCards ? 'pi pi-eye-slash' : 'pi pi-list'} /> {showCards ? 'Hide Registrations' : 'View Registrations'}
          </button>
        </div>
      </div>

      <div className="console-stats">
        <article className="console-stat">
          <span className="console-stat-icon pi pi-graduation-cap" />
          <div><strong>{stats.totalTeachers}</strong><span>Total Teachers</span><small>registered on platform</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon pi pi-users" />
          <div><strong>{stats.totalStudents}</strong><span>Total Students</span><small>awaiting tutor match</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon pi pi-wallet" />
          <div><strong>{formatCurrency(stats.revenue)}</strong><span>Fee Revenue (YTD)</span><small>payments settled</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon pi pi-hourglass" />
          <div><strong>{stats.actionRequired}</strong><span>Action Required</span><small>reviews queued today</small></div>
        </article>
      </div>

      <section className="console-panel">
        <div className="console-tabs">
          <button className={tab === 'Teacher' ? 'active' : ''} onClick={() => setTab('Teacher')}>
            <i className="pi pi-graduation-cap" /> Teacher Registrations <b>{rows.Teacher.length}</b>
          </button>
          <button className={tab === 'Student' ? 'active' : ''} onClick={() => setTab('Student')}>
            <i className="pi pi-users" /> Student Registrations <b>{rows.Student.length}</b>
          </button>
        </div>

        <div className="console-toolbar">
          <label className="console-search">
            <span className="pi pi-search" aria-hidden="true" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, email or contact" />
          </label>
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by payment status">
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
                <th>Contact</th>
                <th>{tab === 'Teacher' ? 'Class Range' : 'Class'}</th>
                <th>Plan &amp; Fee</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={`${row.role}-${row.id}`}>
                  <td><strong>{row.name}</strong><small>{row.id}</small></td>
                  <td><strong>{row.email}</strong><small>{row.secondary}</small></td>
                  <td><span className="class-pill">{row.classRange}</span></td>
                  <td><strong className="plan-name">Standard Plan</strong><small className="plan-fee">{formatCurrency(row.fee)}</small></td>
                  <td>
                    <span className={`console-status ${statusClass(row.paymentStatus)}`}>
                      <i className={row.paymentStatus === 'Paid' ? 'pi pi-check-circle' : 'pi pi-clock'} /> {statusLabel(row.paymentStatus)}
                    </span>
                  </td>
                  <td><button className="manage-button" onClick={() => setSelected(row)}><i className="pi pi-eye" /> Manage</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {showCards ? <MobileRecordList cards={mobileCards} emptyText="No registrations match this view." /> : null}
        {!filtered.length && !showCards ? <p className="console-empty">No registrations match this view.</p> : null}
      </section>
    </div>
  );
}
