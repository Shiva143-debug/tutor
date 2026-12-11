import { useState } from 'react';
import Button from './Button';
import RegistrationSummaryCard from './RegistrationSummaryCard';
import { formatCurrency } from '../utils/storage';

const METHODS = [
  { id: 'UPI', icon: 'pi pi-qrcode', label: 'UPI payment', note: 'Instant transfer via any UPI app' },
  { id: 'Credit/Debit Card', icon: 'pi pi-credit-card', label: 'Credit / debit card', note: 'Visa, Mastercard, RuPay' },
  { id: 'Net Banking', icon: 'pi pi-building-columns', label: 'Net banking', note: 'Secure transfer from your bank' },
];

export default function PaymentWizard({ role, data, fee, onPay, stepNumber = 4 }) {
  const [method, setMethod] = useState('UPI');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const pay = async () => {
    setError('');
    setLoading(true);
    try {
      await onPay(method);
    } catch (paymentError) {
      setError(paymentError instanceof Error ? paymentError.message : 'Payment could not be completed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`payment-wizard-layout ${role.toLowerCase()}-payment-wizard`}>
      <RegistrationSummaryCard role={role} data={data} />

      <aside className="payment-wizard-card">
        <div className="payment-wizard-head">
          <span className="payment-head-icon pi pi-shield" />
          <div>
            <span>Step {stepNumber} · Secure payment</span>
            <h2>Choose your payment method</h2>
            <p>Your registration details are saved. Complete this one-time fee to continue.</p>
          </div>
        </div>

        <div className="payment-methods">
          {METHODS.map((item) => (
            <label className={method === item.id ? 'active' : ''} key={item.id}>
              <input type="radio" name="payment-method" checked={method === item.id} onChange={() => setMethod(item.id)} />
              <span className={`payment-method-icon ${item.icon}`} />
              <span><strong>{item.label}</strong><small>{item.note}</small></span>
              <i>{method === item.id ? '✓' : ''}</i>
            </label>
          ))}
        </div>

        {method === 'UPI' ? (
          <div className="payment-qr">
            <div>
              <span>UPI QR preview</span>
              <strong>Scan with any UPI app</strong>
              <small>Demo payment flow. Backend verification can be connected later.</small>
              <span className="payment-qr-tag"><i className="pi pi-info-circle" /> Demo checkout</span>
            </div>
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=brightpath@upi%26pn=BrightPath%26am=${fee}`}
              alt="BrightPath UPI QR"
            />
          </div>
        ) : (
          <div className="payment-method-note">
            <span>Secure {method}</span>
            <p>Payment details will be collected by the configured payment gateway.</p>
          </div>
        )}

        <div className="payment-total-breakdown">
          <div><span>{role} registration fee</span><strong>{formatCurrency(fee)}</strong></div>
          <div><span>Gateway charges</span><strong>Included</strong></div>
        </div>
        <div className="payment-total">
          <div><span>Total payable</span><small>Secure checkout</small></div>
          <strong>{formatCurrency(fee)}</strong>
        </div>

        {error ? <p className="payment-error">{error}</p> : null}
        <Button onClick={pay} disabled={loading} className={`payment-submit ${loading ? 'is-loading' : ''}`}>
          <i className={loading ? 'pi pi-spinner' : 'pi pi-lock'} />
          {loading ? 'Processing securely…' : `Pay ${formatCurrency(fee)} & complete`}
          {!loading ? <i className="pi pi-arrow-right" /> : null}
        </Button>
        <div className="payment-security"><span>◆</span> Encrypted demo checkout · No card details stored</div>
      </aside>
    </div>
  );
}
