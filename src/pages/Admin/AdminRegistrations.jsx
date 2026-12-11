import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppContext';
import StatusBadge from '../../components/StatusBadge';
import { formatCurrency } from '../../utils/storage';
import MobileRecordList from '../../components/MobileRecordList';

export default function AdminRegistrations() {
  const { teachers, students, payments } = useAppData();
  const [showCards, setShowCards] = useState(false);
  const collected = payments.filter((p) => p.status === 'Success').reduce((sum, p) => sum + Number(p.amount || 0), 0);

  const stats = [
    { icon: 'pi pi-id-card', value: teachers.length + students.length, label: 'Total Registrations', note: 'all applications' },
    { icon: 'pi pi-graduation-cap', value: teachers.length, label: 'Total Teachers', note: 'tutor applications' },
    { icon: 'pi pi-users', value: students.length, label: 'Total Students', note: 'learner sign-ups' },
    { icon: 'pi pi-wallet', value: formatCurrency(collected), label: 'Fee Collection', note: 'settled payments' },
  ];

  const mobileCards = [
    ...teachers.map((teacher) => ({
      id: teacher.id,
      title: teacher.fullName || 'Teacher',
      subtitle: `Teacher · ${teacher.id}`,
      badge: <StatusBadge status={teacher.paymentStatus} />,
      fields: [
        ['Email', teacher.email || '—'],
        ['Mobile', teacher.mobile || '—'],
        ['Subjects', (teacher.subjects || []).join(', ') || '—'],
        ['Payment', teacher.paymentStatus || '—'],
        ['Status', teacher.status || '—'],
      ],
    })),
    ...students.map((student) => ({
      id: student.id,
      title: student.studentName || 'Student',
      subtitle: `Student · ${student.id}`,
      badge: <StatusBadge status={student.paymentStatus} />,
      fields: [
        ['Email', student.email || '—'],
        ['Parent', student.parentName || '—'],
        ['Class', student.currentClass || '—'],
        ['Payment', student.paymentStatus || '—'],
        ['Status', student.status || '—'],
      ],
    })),
  ];

  return (
    <div className={`admin-console ${showCards ? 'showing-cards' : ''}`}>
      <div className="console-heading">
        <div>
          <span className="console-kicker">Registration ledger</span>
          <h1>Enrollment &amp; Fee Registrations</h1>
          <p>A consolidated view of every teacher application, student registration, and fee payment.</p>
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
        {stats.map((stat) => (
          <article className="console-stat" key={stat.label}>
            <span className={`console-stat-icon ${stat.icon}`} />
            <div><strong>{stat.value}</strong><span>{stat.label}</span><small>{stat.note}</small></div>
          </article>
        ))}
      </div>

      <section className="console-panel">
        <div className="console-tabs">
          <button className="active" type="button"><i className="pi pi-list" /> All Registrations <b>{teachers.length + students.length}</b></button>
        </div>
        <div className="console-table-wrap">
          <table className="console-table">
            <thead>
              <tr><th>Registration ID</th><th>Name</th><th>Email / Mobile</th><th>Type</th><th>Details</th><th>Payment</th><th>Status</th></tr>
            </thead>
            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher.id}>
                  <td><strong>{teacher.id}</strong></td>
                  <td><strong>{teacher.fullName}</strong></td>
                  <td><strong>{teacher.email}</strong><small>{teacher.mobile}</small></td>
                  <td><span className="class-pill">Teacher</span></td>
                  <td>{(teacher.subjects || []).join(', ') || '—'}</td>
                  <td><StatusBadge status={teacher.paymentStatus} /></td>
                  <td><StatusBadge status={teacher.status} /></td>
                </tr>
              ))}
              {students.map((student) => (
                <tr key={student.id}>
                  <td><strong>{student.id}</strong></td>
                  <td><strong>{student.studentName}</strong></td>
                  <td><strong>{student.email}</strong><small>{student.mobile}</small></td>
                  <td><span className="class-pill">Student</span></td>
                  <td>{student.currentClass || '—'} · {(student.subjects || []).join(', ') || '—'}</td>
                  <td><StatusBadge status={student.paymentStatus} /></td>
                  <td><StatusBadge status={student.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {showCards ? <MobileRecordList cards={mobileCards} emptyText="No registrations yet. New applications will appear here." /> : null}
        {!teachers.length && !students.length && !showCards ? <p className="console-empty">No registrations yet. New applications will appear here.</p> : null}
      </section>
      <p className="admin-note">Use the Teachers and Students pages for detailed management and account actions.</p>
    </div>
  );
}
