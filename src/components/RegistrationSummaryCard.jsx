import { FIELD_LABELS } from './fieldLabels';

const SECTIONS = {
  Student: [
    ['Personal information', ['studentName', 'parentName', 'email', 'studentMobile', 'parentMobile', 'gender', 'dob', 'address', 'city', 'state', 'photoName']],
    ['Academic information', ['currentClass', 'schoolName', 'board']],
    ['Tuition requirements', ['subjects', 'teachingMode', 'preferredTutorLocation', 'days', 'timings', 'notes']],
  ],
  Teacher: [
    ['Personal information', ['fullName', 'email', 'mobile', 'altMobile', 'gender', 'dob', 'address', 'city', 'state', 'photoName']],
    ['Qualifications', ['qualification', 'college', 'specialization', 'experience']],
    ['Teaching preferences', ['subjects', 'languages', 'board', 'classesFrom', 'classesTo', 'teachingMode', 'preferredTeachingLocation', 'days', 'timings', 'feeExpected']],
  ],
};

const formatValue = (value) => {
  if (Array.isArray(value)) return value.join(', ') || '—';
  if (value === undefined || value === null || value === '') return '—';
  return String(value);
};

export default function RegistrationSummaryCard({ role, data }) {
  const sections = SECTIONS[role] || [];
  const photo = data?.photoDataUrl;

  return (
    <section className="registration-summary-card">
      <div className="registration-summary-head">
        <div className="registration-summary-icon">{role === 'Student' ? '◎' : '♙'}</div>
        <div>
          <span>Registration review</span>
          <h2>{role} details</h2>
        </div>
        <span className="registration-summary-check">✓ Complete</span>
      </div>

      {photo ? (
        <div className="registration-summary-photo">
          <img src={photo} alt={`${role} profile`} />
          <div><strong>{data?.studentName || data?.fullName || role}</strong><span>Profile image uploaded</span></div>
        </div>
      ) : null}

      {sections.map(([title, fields]) => (
        <div className="registration-summary-section" key={title}>
          <h3>{title}</h3>
          <div className="registration-summary-grid">
            {fields.map((field) => (
              <div className="registration-summary-item" key={field}>
                <span>{FIELD_LABELS[field]}</span>
                <strong>{formatValue(data?.[field])}</strong>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
