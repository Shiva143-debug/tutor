export default function Field({ label, required, error, children, className = '' }) {
  return (
    <label className={`input-group ${className}`.trim()}>
      <span className="input-label">{label}{required ? <span className="req"> *</span> : null}</span>
      {children}
      {error ? <span className="input-error">{error}</span> : null}
    </label>
  );
}
