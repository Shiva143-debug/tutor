import { useMemo, useState } from 'react';
import { useAppData } from '../../context/AppContext';
import StatusBadge from '../../components/StatusBadge';
import MobileRecordList from '../../components/MobileRecordList';

const DUMMY_TEACHERS = [
  { id: 'T-D1', fullName: 'Asha Verma', email: 'asha.verma@example.com', mobile: '9876543210', subjects: ['Math', 'Physics'], teachingMode: 'Online', paymentStatus: 'Paid', status: 'Active' },
  { id: 'T-D2', fullName: 'Rahul Mehta', email: 'rahul.mehta@example.com', mobile: '9876500002', subjects: ['Chemistry'], teachingMode: 'Offline', paymentStatus: 'Pending', status: 'Active' },
  { id: 'T-D3', fullName: 'Neha Kapoor', email: 'neha.kapoor@example.com', mobile: '9876500003', subjects: ['English', 'Hindi'], teachingMode: 'Both', paymentStatus: 'Paid', status: 'Inactive' },
];

export default function AdminTeachers() {
  const { teachers, updateTeacher } = useAppData();
  const [q, setQ] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [showCards, setShowCards] = useState(false);

  // TODO: fetch from backend via api.fetchTeachers()
  const data = (teachers && teachers.length ? teachers : DUMMY_TEACHERS);

  const filtered = useMemo(() => {
    return data.filter((teacher) => {
      const text = `${teacher.id || ''} ${teacher.fullName || ''} ${teacher.email || ''} ${teacher.mobile || ''} ${(teacher.subjects || []).join(' ')}`.toLowerCase();
      const matchesQuery = !q || text.includes(q.toLowerCase());
      const matchesPayment = !paymentFilter || teacher.paymentStatus === paymentFilter;
      return matchesQuery && matchesPayment;
    });
  }, [data, q, paymentFilter]);

  const toggleStatus = (teacher) => {
    if (typeof updateTeacher === 'function' && teachers?.some((item) => item.id === teacher.id)) {
      updateTeacher(teacher.id, { status: teacher.status === 'Active' ? 'Inactive' : 'Active' });
    } else {
      alert(`Demo record: ${teacher.fullName}`);
    }
  };

  const mobileCards = filtered.map((teacher) => ({
    id: teacher.id,
    title: teacher.fullName || 'Teacher',
    subtitle: `${teacher.id} · ${teacher.teachingMode || 'Mode not set'}`,
    badge: <StatusBadge status={teacher.paymentStatus} />,
    fields: [
      ['Email', teacher.email || '—'],
      ['Mobile', teacher.mobile || '—'],
      ['Subjects', (teacher.subjects || []).join(', ') || '—'],
      ['Payment', teacher.paymentStatus || '—'],
      ['Status', teacher.status || '—'],
    ],
    actions: <button className="manage-button" onClick={() => toggleStatus(teacher)}>{teacher.status === 'Active' ? 'Deactivate' : 'Activate'}</button>,
  }));

  return (
    <div className={`admin-console ${showCards ? 'showing-cards' : ''}`}>
      <div className="console-heading">
        <div>
          <span className="console-kicker">Faculty management</span>
          <h1>Teacher Registrations</h1>
          <p>Review tutor profiles, verify payments, and manage account access.</p>
        </div>
        <div className="console-heading-actions">
          <button className="console-action mobile-records-toggle" onClick={() => setShowCards((value) => !value)}>
            <i className={showCards ? 'pi pi-eye-slash' : 'pi pi-list'} /> {showCards ? 'Hide Teachers' : 'View Teachers'}
          </button>
        </div>
      </div>

      <div className="console-stats">
        <article className="console-stat">
          <span className="console-stat-icon pi pi-graduation-cap" />
          <div><strong>{data.length}</strong><span>Total Teachers</span><small>on the platform</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon pi pi-check-circle" />
          <div><strong>{data.filter((item) => item.status === 'Active').length}</strong><span>Active Accounts</span><small>available for matching</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon pi pi-clock" />
          <div><strong>{data.filter((item) => item.paymentStatus === 'Pending').length}</strong><span>Pending Payments</span><small>awaiting verification</small></div>
        </article>
      </div>

      <section className="console-panel">
        <div className="console-toolbar">
          <label className="console-search">
            <span className="pi pi-search" aria-hidden="true" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, mobile or subject" />
          </label>
          <select className="select-control" value={paymentFilter} onChange={(e) => setPaymentFilter(e.target.value)} aria-label="Filter by payment status">
            <option value="">All payments</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
          </select>
        </div>
        <div className="console-table-wrap">
          <table className="console-table">
            <thead>
              <tr><th>ID</th><th>Teacher</th><th>Email / Mobile</th><th>Subjects</th><th>Mode</th><th>Payment</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map((teacher) => (
                <tr key={teacher.id}>
                  <td><strong>{teacher.id}</strong></td>
                  <td><strong>{teacher.fullName}</strong></td>
                  <td><strong>{teacher.email}</strong><small>{teacher.mobile}</small></td>
                  <td><div className="subject-chips">{(teacher.subjects || []).map((subject) => <span key={subject}>{subject}</span>)}</div></td>
                  <td><span className="class-pill">{teacher.teachingMode || '—'}</span></td>
                  <td><StatusBadge status={teacher.paymentStatus} /></td>
                  <td><StatusBadge status={teacher.status} /></td>
                  <td>
                    <button className="manage-button" onClick={() => toggleStatus(teacher)}>
                      {teacher.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {showCards ? <MobileRecordList cards={mobileCards} emptyText="No teacher records match this view." /> : null}
        {!filtered.length && !showCards ? <p className="console-empty">No teacher records match this view.</p> : null}
      </section>
    </div>
  );
}
