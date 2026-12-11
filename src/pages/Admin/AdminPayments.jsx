import { useMemo, useState } from 'react';
import { useAppData } from '../../context/AppContext';
import StatusBadge from '../../components/StatusBadge';
import { formatCurrency } from '../../utils/storage';
import MobileRecordList from '../../components/MobileRecordList';

export default function AdminPayments() {
  const { payments } = useAppData();
  const [q, setQ] = useState('');
  const [showCards, setShowCards] = useState(false);

  const filtered = useMemo(() => payments.filter((payment) =>
    `${payment.id} ${payment.regId} ${payment.name} ${payment.userType}`.toLowerCase().includes(q.toLowerCase())
  ), [payments, q]);

  const settled = payments.filter((payment) => payment.status === 'Success');
  const collected = settled.reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

  const mobileCards = filtered.map((payment) => ({
    id: payment.id,
    title: payment.name,
    subtitle: `${payment.userType} · ${payment.regId}`,
    badge: <StatusBadge status={payment.status} />,
    fields: [
      ['Transaction', payment.id],
      ['Registration', payment.regId],
      ['Amount', formatCurrency(payment.amount)],
      ['Method', payment.method],
      ['Date', new Date(payment.date).toLocaleString()],
    ],
  }));

  return (
    <div className={`admin-console ${showCards ? 'showing-cards' : ''}`}>
      <div className="console-heading">
        <div>
          <span className="console-kicker">Fee transactions</span>
          <h1>Payments</h1>
          <p>Track every registration payment, verify status, and reconcile the fee ledger.</p>
        </div>
        <div className="console-heading-actions">
          <button className="console-action mobile-records-toggle" onClick={() => setShowCards((value) => !value)}>
            <i className={showCards ? 'pi pi-eye-slash' : 'pi pi-list'} /> {showCards ? 'Hide Payments' : 'View Payments'}
          </button>
        </div>
      </div>

      <div className="console-stats">
        <article className="console-stat">
          <span className="console-stat-icon pi pi-wallet" />
          <div><strong>{formatCurrency(collected)}</strong><span>Collected</span><small>settled transactions</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon pi pi-check-circle" />
          <div><strong>{settled.length}</strong><span>Successful</span><small>verified payments</small></div>
        </article>
        <article className="console-stat">
          <span className="console-stat-icon pi pi-receipt" />
          <div><strong>{payments.length}</strong><span>Total Transactions</span><small>all recorded attempts</small></div>
        </article>
      </div>

      <section className="console-panel">
        <div className="console-toolbar">
          <label className="console-search">
            <span className="pi pi-search" aria-hidden="true" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search transaction, name or registration ID" />
          </label>
        </div>
        <div className="console-table-wrap">
          <table className="console-table">
            <thead>
              <tr><th>Transaction ID</th><th>Registration ID</th><th>Name</th><th>User Type</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr>
            </thead>
            <tbody>
              {filtered.map((payment) => (
                <tr key={payment.id}>
                  <td><strong>{payment.id}</strong></td>
                  <td><strong>{payment.regId}</strong></td>
                  <td><strong>{payment.name}</strong></td>
                  <td><span className="class-pill">{payment.userType}</span></td>
                  <td><strong className="plan-fee">{formatCurrency(payment.amount)}</strong></td>
                  <td>{payment.method}</td>
                  <td><StatusBadge status={payment.status} /></td>
                  <td>{new Date(payment.date).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {showCards ? <MobileRecordList cards={mobileCards} emptyText="No transactions match this search." /> : null}
        {!filtered.length && !showCards ? <p className="console-empty">No transactions match this search.</p> : null}
      </section>
    </div>
  );
}
