import { useMemo, useState } from 'react';
import { useAppData } from '../../context/AppContext';
import StatusBadge from '../../components/StatusBadge';
import MobileRecordList from '../../components/MobileRecordList';

const DUMMY_STUDENTS = [
  { id: 'S-D1', studentName: 'Rohan Mehta', parentName: 'Pooja Mehta', email: 'pooja@example.com', mobile: '9876501234', currentClass: 'Class 10', subjects: ['Math', 'Science'], teachingMode: 'Both', paymentStatus: 'Paid', status: 'Active' },
  { id: 'S-D2', studentName: 'Ananya Singh', parentName: 'Rakesh Singh', email: 'rakesh@example.com', mobile: '9876502222', currentClass: 'Class 8', subjects: ['English'], teachingMode: 'Online', paymentStatus: 'Pending', status: 'Active' },
];

export default function AdminStudents() {
  const { students, updateStudent } = useAppData();
  const [q, setQ] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [showCards, setShowCards] = useState(false);

  // TODO: fetch from backend via api.fetchStudents()
  const data = (students && students.length ? students : DUMMY_STUDENTS);

  const filtered = useMemo(() => {
    return data.filter((student) => {
      const text = `${student.id || ''} ${student.studentName || ''} ${student.parentName || ''} ${student.email || ''} ${student.mobile || ''} ${student.currentClass || ''}`.toLowerCase();
      const matchesQuery = !q || text.includes(q.toLowerCase());
      const matchesPayment = !paymentFilter || student.paymentStatus === paymentFilter;
      return matchesQuery && matchesPayment;
    });
  }, [data, q, paymentFilter]);

  const toggleStatus = (student) => {
    if (typeof updateStudent === 'function' && students?.some((item) => item.id === student.id)) {
      updateStudent(student.id, { status: student.status === 'Active' ? 'Inactive' : 'Active' });
    } else {
      alert('Demo: after payment, matched tutor details will be shown here (backend later).');
    }
  };

  const mobileCards = filtered.map((student) => ({
    id: student.id,
    title: student.studentName || 'Student',
    subtitle: `${student.id} · ${student.currentClass || 'Class not set'}`,
    badge: <StatusBadge status={student.paymentStatus} />,
    fields: [
      ['Parent', student.parentName || '—'],
      ['Email', student.email || '—'],
      ['Subjects', (student.subjects || []).join(', ') || '—'],
      ['Payment', student.paymentStatus || '—'],
      ['Status', student.status || '—'],
    ],
    actions: <button className="manage-button" onClick={() => toggleStatus(student)}>{student.status === 'Active' ? 'Deactivate' : 'Activate'}</button>,
  }));

  return (
    <div className={`admin-console ${showCards ? 'showing-cards' : ''}`}>
      <div className="console-heading">
        <div>
          <span className="console-kicker">Learner management</span>
          <h1>Student Registrations</h1>
          <p>Review learner requirements and manage accounts after payment and tutor matching.</p>
        </div>
        <div className="console-heading-actions">
          <button className="console-action mobile-records-toggle" onClick={() => setShowCards((value) => !value)}>
            <i className={showCards ? 'pi pi-eye-slash' : 'pi pi-list'} /> {showCards ? 'Hide Students' : 'View Students'}
          </button>
        </div>
      </div>

      <div className="console-stats">
        <article className="console-stat">
          <span className="console-stat-icon pi pi-users" />
          <div><strong>{data.length}</strong><span>Total Students</span><small>registered learners</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon pi pi-check-circle" />
          <div><strong>{data.filter((item) => item.paymentStatus === 'Paid').length}</strong><span>Payments Verified</span><small>ready for matching</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon pi pi-book" />
          <div><strong>{new Set(data.map((item) => item.currentClass).filter(Boolean)).size}</strong><span>Classes Covered</span><small>across all learners</small></div>
        </article>
      </div>

      <section className="console-panel">
        <div className="console-toolbar">
          <label className="console-search">
            <span className="pi pi-search" aria-hidden="true" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search student, parent, email or class" />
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
              <tr><th>ID</th><th>Student</th><th>Parent</th><th>Class</th><th>Subjects</th><th>Mode</th><th>Payment</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map((student) => (
                <tr key={student.id}>
                  <td><strong>{student.id}</strong></td>
                  <td><strong>{student.studentName}</strong></td>
                  <td><strong>{student.parentName}</strong><small>{student.email}</small></td>
                  <td><span className="class-pill">{student.currentClass || '—'}</span></td>
                  <td><div className="subject-chips">{(student.subjects || []).map((subject) => <span key={subject}>{subject}</span>)}</div></td>
                  <td><span className="class-pill">{student.teachingMode || '—'}</span></td>
                  <td><StatusBadge status={student.paymentStatus} /></td>
                  <td><StatusBadge status={student.status} /></td>
                  <td>
                    <button className="manage-button" onClick={() => toggleStatus(student)}>
                      {student.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {showCards ? <MobileRecordList cards={mobileCards} emptyText="No student records match this view." /> : null}
        {!filtered.length && !showCards ? <p className="console-empty">No student records match this view.</p> : null}
      </section>
      <p className="admin-note">Tutor matching and profile sharing can be connected to the backend once payments are verified.</p>
    </div>
  );
}
