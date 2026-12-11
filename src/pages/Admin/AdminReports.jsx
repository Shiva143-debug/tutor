import { useAppData } from '../../context/AppContext';
import { formatCurrency } from '../../utils/storage';

export default function AdminReports() {
  const { teachers, students, payments } = useAppData();
  const collected = payments.filter((payment) => payment.status === 'Success').reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

  return (
    <div className="admin-console">
      <div className="console-heading">
        <div>
          <span className="console-kicker">Insights &amp; analytics</span>
          <h1>Reports</h1>
          <p>A snapshot of registrations and fee collection. Detailed analytics can be connected to backend reporting APIs.</p>
        </div>
      </div>

      <div className="console-stats">
        <article className="console-stat">
          <span className="console-stat-icon pi pi-graduation-cap" />
          <div><strong>{teachers.length}</strong><span>Teacher Registrations</span><small>all time</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon pi pi-users" />
          <div><strong>{students.length}</strong><span>Student Registrations</span><small>all time</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon pi pi-wallet" />
          <div><strong>{formatCurrency(collected)}</strong><span>Fee Collection</span><small>successful payments</small></div>
        </article>
      </div>

      <div className="admin-report-card">
        <span className="admin-report-icon pi pi-chart-bar" />
        <h2>Advanced reporting is coming soon</h2>
        <p>Exportable registration trends, payment reconciliation, and tutor matching analytics will appear here once the reporting service is connected.</p>
      </div>
    </div>
  );
}
