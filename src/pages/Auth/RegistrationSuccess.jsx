import { Link, useLocation } from 'react-router-dom';
import { formatCurrency } from '../../utils/storage';
import '../Registration.css';

export default function RegistrationSuccess({ roleLabel }) {
  const location = useLocation();
  const state = location.state || {};
  const label = roleLabel || state.type || 'Registration';

  const details = [
    ['Registration ID', state.id || 'N/A'],
    ['Amount Paid', state.amount ? formatCurrency(state.amount) : 'N/A'],
    ['Payment Method', state.method || 'N/A'],
  ];
  if (state.className) details.push(['Class', state.className]);
  if (state.subjects?.length) details.push(['Subjects', state.subjects.join(', ')]);

  return (
    <div className="success-page">
      <div className="success-card card">
        <span className="success-icon pi pi-check-circle" aria-hidden="true" />
        <span className="success-kicker">{label} completed</span>
        <h1>Payment Successful</h1>
        <p className="success-lead">Your registration has been submitted successfully. Our team will review and contact you shortly.</p>
        <div className="success-details">
          {details.map(([labelText, value]) => (
            <div className="success-row" key={labelText}>
              <span>{labelText}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        <div className="success-actions">
          <Link to="/" className="btn btn-primary"><i className="pi pi-home" /> Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
