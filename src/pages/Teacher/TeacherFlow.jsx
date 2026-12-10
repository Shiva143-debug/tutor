import React from 'react';
import { useNavigate } from 'react-router-dom';
import Stepper from '../../components/Stepper';
import Field from '../../components/Field';
import Button from '../../components/Button';
import { BOARDS, CLASSES, SUBJECTS, DAYS, MODES } from '../../utils/constants';
import { api } from '../../services/api';

const steps = ['Personal Information', 'Qualifications & Preferences', 'Payment'];

export default function TeacherFlow() {
  const navigate = useNavigate();
  const [step, setStep] = React.useState(1);
  const [data, setData] = React.useState({
    fullName: '', email: '', mobile: '', altMobile: '', gender: '', dob: '',
    address: '', city: '', state: '', qualification: '', college: '', experience: '', specialization: '',
    subjects: [], languages: '', board: [], classesFrom: '', classesTo: '', teachingMode: '', preferredTeachingLocation: '',
    days: [], timings: '', feeExpected: '',
  });
  const [errors, setErrors] = React.useState({});

  const set = (k, v) => setData((p) => ({ ...p, [k]: v }));
  const toggleArr = (k, v) => setData((p) => ({ ...p, [k]: p[k].includes(v) ? p[k].filter(x => x !== v) : [...p[k], v] }));

  const validateStep1 = () => {
    const e = {};
    if (!data.fullName.trim()) e.fullName = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Valid email required';
    if (!/^\d{10}$/.test(data.mobile)) e.mobile = '10 digit mobile required';
    if (!data.gender) e.gender = 'Required';
    if (!data.dob) e.dob = 'Required';
    if (!data.address.trim()) e.address = 'Required';
    if (!data.city.trim()) e.city = 'Required';
    if (!data.state.trim()) e.state = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e = {};
    if (!data.qualification.trim()) e.qualification = 'Required';
    if (!data.college.trim()) e.college = 'Required';
    if (!data.experience.trim()) e.experience = 'Required';
    if (!data.subjects.length) e.subjects = 'Select at least one subject';
    if (!data.board.length) e.board = 'Select at least one board/curriculum';
    if (!data.classesFrom) e.classesFrom = 'Required';
    if (!data.classesTo) e.classesTo = 'Required';
    if (data.classesFrom && data.classesTo && CLASSES.indexOf(data.classesFrom) > CLASSES.indexOf(data.classesTo)) e.classesTo = 'To class must be same or after From class';
    if (!data.teachingMode) e.teachingMode = 'Required';
    if (!data.days.length) e.days = 'Select at least one day';
    if (!data.timings.trim()) e.timings = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = async () => {
    if (step === 1) {
      if (!validateStep1()) return;
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!validateStep2()) return;
      console.log('[Teacher Registration Submit]', data);
      // TODO: connect backend later
      await api.registerTeacher(data);
      navigate('/teacher/payment', { state: { data } });
    }
  };

  const prev = () => setStep((s) => Math.max(1, s - 1));

  return (
    <div className="registration-page">
      <div className="container registration-container">
        <span className="eyebrow">Teacher enrolment</span>
        <h1 className="section-title">Teach with BrightPath</h1>
        <Stepper steps={steps} current={step} />
        <div className="registration-card card">
          {step === 1 && (
            <>
              <h2>Step 1: Personal Information</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '0 12px' }}>
                <Field label="Full Name" required error={errors.fullName}><input className="input-control" value={data.fullName} onChange={(e)=>set('fullName', e.target.value)} /></Field>
                <Field label="Email" required error={errors.email}><input className="input-control" type="email" value={data.email} onChange={(e)=>set('email', e.target.value)} /></Field>
                <Field label="Mobile Number" required error={errors.mobile}><input className="input-control" value={data.mobile} onChange={(e)=>set('mobile', e.target.value)} /></Field>
                <Field label="Date of Birth" required error={errors.dob}><input className="input-control" type="date" value={data.dob} onChange={(e)=>set('dob', e.target.value)} /></Field>
                <Field label="Gender" required error={errors.gender}><select className="select-control" value={data.gender} onChange={(e)=>set('gender', e.target.value)}><option value="">Select</option><option>Female</option><option>Male</option><option>Other</option></select></Field>
                <Field label="City" required error={errors.city}><input className="input-control" value={data.city} onChange={(e)=>set('city', e.target.value)} /></Field>
                <Field label="State" required error={errors.state}><input className="input-control" value={data.state} onChange={(e)=>set('state', e.target.value)} /></Field>
              </div>
              <Field label="Address" required error={errors.address}><textarea className="textarea-control" rows="2" value={data.address} onChange={(e)=>set('address', e.target.value)} /></Field>
              <Field label="Profile Photo"><input className="input-control" type="file" /></Field>
            </>
          )}
          {step === 2 && (
            <>
              <h2>Step 2: Qualifications & Preferences</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '0 12px' }}>
                <Field label="Highest Qualification" required error={errors.qualification}><input className="input-control" value={data.qualification} onChange={(e)=>set('qualification', e.target.value)} /></Field>
                <Field label="College / University" required error={errors.college}><input className="input-control" value={data.college} onChange={(e)=>set('college', e.target.value)} /></Field>
                <Field label="Specialization"><input className="input-control" value={data.specialization} onChange={(e)=>set('specialization', e.target.value)} /></Field>
                <Field label="Experience (years)" required error={errors.experience}><input className="input-control" value={data.experience} onChange={(e)=>set('experience', e.target.value)} /></Field>
              </div>
              <Field label="Subjects" required error={errors.subjects}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{SUBJECTS.map(s => (<label key={s} style={{ display: 'inline-flex', gap: 4, alignItems: 'center', padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 999, background: data.subjects.includes(s) ? '#f6f4ef' : '#fff', fontSize: 12 }}><input type="checkbox" checked={data.subjects.includes(s)} onChange={()=>toggleArr('subjects', s)} /> {s}</label>))}</div>
              </Field>
              <Field label="Board / Curriculum" required error={errors.board}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{BOARDS.map(s => (<label key={s} style={{ display: 'inline-flex', gap: 4, alignItems: 'center', padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 999, background: data.board.includes(s) ? '#f6f4ef' : '#fff', fontSize: 12 }}><input type="checkbox" checked={data.board.includes(s)} onChange={()=>toggleArr('board', s)} /> {s}</label>))}</div>
              </Field>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '0 12px' }}>
                <Field label="From Class" required error={errors.classesFrom}><select className="select-control" value={data.classesFrom} onChange={(e)=>set('classesFrom', e.target.value)}><option value="">Select</option>{CLASSES.map(c => <option key={c}>{c}</option>)}</select></Field>
                <Field label="To Class" required error={errors.classesTo}><select className="select-control" value={data.classesTo} onChange={(e)=>set('classesTo', e.target.value)}><option value="">Select</option>{CLASSES.map(c => <option key={c}>{c}</option>)}</select></Field>
                <Field label="Teaching Mode" required error={errors.teachingMode}><select className="select-control" value={data.teachingMode} onChange={(e)=>set('teachingMode', e.target.value)}><option value="">Select</option>{MODES.map(c => <option key={c}>{c}</option>)}</select></Field>
              </div>
                <Field label="Languages you can teach/speak"><input className="input-control" placeholder="e.g. English, Hindi" value={data.languages} onChange={(e)=>set('languages', e.target.value)} /></Field>
                <Field label="Preferred teaching location (where you want to teach)"><input className="input-control" placeholder="e.g. Kolkata, Salt Lake / Online" value={data.preferredTeachingLocation} onChange={(e)=>set('preferredTeachingLocation', e.target.value)} /></Field>
              <Field label="Available Days" required error={errors.days}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{DAYS.map(s => (<label key={s} style={{ display: 'inline-flex', gap: 4, alignItems: 'center', padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 999, background: data.days.includes(s) ? '#f6f4ef' : '#fff', fontSize: 12 }}><input type="checkbox" checked={data.days.includes(s)} onChange={()=>toggleArr('days', s)} /> {s}</label>))}</div>
              </Field>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '0 12px' }}>
                <Field label="Preferred Timings" required error={errors.timings}><input className="input-control" placeholder="e.g. 4 PM - 7 PM" value={data.timings} onChange={(e)=>set('timings', e.target.value)} /></Field>
                <Field label="Expected Fee (optional)"><input className="input-control" value={data.feeExpected} onChange={(e)=>set('feeExpected', e.target.value)} /></Field>
              </div>
            </>
          )}
          <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
            {step > 1 ? <Button variant="secondary" onClick={prev}>Previous</Button> : null}
            <Button onClick={next}>{step === 2 ? 'Continue to Payment' : 'Next'}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
