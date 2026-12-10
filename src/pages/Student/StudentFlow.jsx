import React from 'react';
import { useNavigate } from 'react-router-dom';
import Stepper from '../../components/Stepper';
import Field from '../../components/Field';
import Button from '../../components/Button';
import { BOARDS, CLASSES, SUBJECTS, DAYS, MODES } from '../../utils/constants';
import { api } from '../../services/api';

const steps = ['Personal Information', 'Academic Information', 'Tuition Requirements', 'Payment'];

export default function StudentFlow() {
  const navigate = useNavigate();
  const [step, setStep] = React.useState(1);
  const [errors, setErrors] = React.useState({});
  const [photoError, setPhotoError] = React.useState('');
  const [data, setData] = React.useState({
    studentName: '', parentName: '', email: '', studentMobile: '', parentMobile: '',
    gender: '', dob: '', address: '', city: '', state: '',
    currentClass: '', schoolName: '', board: '', subjects: [], teachingMode: '', preferredTutorLocation: '',
    days: [], timings: '', notes: '', photoDataUrl: '', photoName: '',
  });

  const set = (k, v) => setData((p) => ({ ...p, [k]: v }));
  const toggleArr = (k, v) => setData((p) => ({ ...p, [k]: p[k].includes(v) ? p[k].filter(x => x !== v) : [...p[k], v] }));

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];
    setPhotoError('');
    if (!file) {
      set('photoDataUrl', '');
      set('photoName', '');
      return;
    }
    if (!file.type.startsWith('image/')) {
      setPhotoError('Please choose an image file.');
      event.target.value = '';
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setPhotoError('Please choose an image smaller than 3 MB.');
      event.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      set('photoDataUrl', String(reader.result));
      set('photoName', file.name);
    };
    reader.onerror = () => setPhotoError('The selected image could not be read.');
    reader.readAsDataURL(file);
  };

  const validateStep1 = () => {
    const e = {};
    if (!data.studentName.trim()) e.studentName = 'Required';
    if (!data.parentName.trim()) e.parentName = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Valid email required';
    if (!/^\d{10}$/.test(data.studentMobile)) e.studentMobile = '10 digit mobile required';
    if (!/^\d{10}$/.test(data.parentMobile)) e.parentMobile = '10 digit mobile required';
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
    if (!data.currentClass) e.currentClass = 'Required';
    if (!data.board) e.board = 'Required';
    if (!data.schoolName.trim()) e.schoolName = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep3 = () => {
    const e = {};
    if (!data.subjects.length) e.subjects = 'Select at least one subject';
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
      setStep(3);
      return;
    }
    if (step === 3) {
      if (!validateStep3()) return;
      console.log('[Student Registration Submit]', data);
      // TODO: connect backend later
      await api.registerStudent(data);
      navigate('/student/payment', { state: { data } });
    }
  };

  const prev = () => setStep((s) => Math.max(1, s - 1));

  return (
    <div className="registration-page">
      <div className="container registration-container">
        <span className="eyebrow">Student enrolment</span>
        <h1 className="section-title">Find Your Ideal Tutor</h1>
        <Stepper steps={steps} current={step} />
        <div className="registration-card card">
          {step === 1 && (
            <>
              <h2>Step 1: Personal Information</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '0 12px' }}>
                <Field label="Student Name" required error={errors.studentName}><input className="input-control" value={data.studentName} onChange={(e)=>set('studentName', e.target.value)} /></Field>
                <Field label="Parent/Guardian Name" required error={errors.parentName}><input className="input-control" value={data.parentName} onChange={(e)=>set('parentName', e.target.value)} /></Field>
                <Field label="Email" required error={errors.email}><input className="input-control" type="email" value={data.email} onChange={(e)=>set('email', e.target.value)} /></Field>
                <Field label="Student Mobile" required error={errors.studentMobile}><input className="input-control" value={data.studentMobile} onChange={(e)=>set('studentMobile', e.target.value)} /></Field>
                <Field label="Parent Mobile" required error={errors.parentMobile}><input className="input-control" value={data.parentMobile} onChange={(e)=>set('parentMobile', e.target.value)} /></Field>
                <Field label="Gender" required error={errors.gender}><select className="select-control" value={data.gender} onChange={(e)=>set('gender', e.target.value)}><option value="">Select</option><option>Female</option><option>Male</option><option>Other</option></select></Field>
                <Field label="Date of Birth" required error={errors.dob}><input className="input-control" type="date" value={data.dob} onChange={(e)=>set('dob', e.target.value)} /></Field>
                <Field label="City" required error={errors.city}><input className="input-control" value={data.city} onChange={(e)=>set('city', e.target.value)} /></Field>
                <Field label="State" required error={errors.state}><input className="input-control" value={data.state} onChange={(e)=>set('state', e.target.value)} /></Field>
              </div>
              <Field label="Address" required error={errors.address}><textarea className="textarea-control" rows="2" value={data.address} onChange={(e)=>set('address', e.target.value)} /></Field>
              <div className="student-photo-upload">
                <div className="student-photo-preview">
                  {data.photoDataUrl ? <img src={data.photoDataUrl} alt="Student profile preview" /> : <span>◎</span>}
                </div>
                <div>
                  <strong>Student profile image <small>(optional)</small></strong>
                  <p>Upload a clear JPG or PNG image, up to 3 MB.</p>
                  <label className="photo-upload-button">
                    {data.photoDataUrl ? 'Change image' : 'Upload image'}
                    <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handlePhoto} />
                  </label>
                  {data.photoName ? <span className="photo-file-name">{data.photoName}</span> : null}
                  {photoError ? <span className="photo-error">{photoError}</span> : null}
                </div>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <h2>Step 2: Academic Information</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '0 12px' }}>
                <Field label="Class" required error={errors.currentClass}><select className="select-control" value={data.currentClass} onChange={(e)=>set('currentClass', e.target.value)}><option value="">Select</option>{CLASSES.map(c => <option key={c}>{c}</option>)}</select></Field>
                <Field label="School Name" required error={errors.schoolName}><input className="input-control" value={data.schoolName} onChange={(e)=>set('schoolName', e.target.value)} /></Field>
                <Field label="Board / Curriculum" required error={errors.board}><select className="select-control" value={data.board} onChange={(e)=>set('board', e.target.value)}><option value="">Select</option>{BOARDS.map(c => <option key={c}>{c}</option>)}</select></Field>
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <h2>Step 3: Tuition Requirements</h2>
              <Field label="Required Subjects" required error={errors.subjects}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{SUBJECTS.map(s => (<label key={s} style={{ display: 'inline-flex', gap: 4, alignItems: 'center', padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 999, background: data.subjects.includes(s) ? '#f6f4ef' : '#fff', fontSize: 12 }}><input type="checkbox" checked={data.subjects.includes(s)} onChange={()=>toggleArr('subjects', s)} /> {s}</label>))}</div>
              </Field>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '0 12px' }}>
                <Field label="Teaching Mode" required error={errors.teachingMode}><select className="select-control" value={data.teachingMode} onChange={(e)=>set('teachingMode', e.target.value)}><option value="">Select</option>{MODES.map(c => <option key={c}>{c}</option>)}</select></Field>
              </div>
              <Field label="Preferred location to find tutor (area/city)"><input className="input-control" value={data.preferredTutorLocation} onChange={(e)=>set('preferredTutorLocation', e.target.value)} placeholder="e.g. Park Street, Kolkata or Online" /></Field>
              <Field label="Available Days" required error={errors.days}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{DAYS.map(s => (<label key={s} style={{ display: 'inline-flex', gap: 4, alignItems: 'center', padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 999, background: data.days.includes(s) ? '#f6f4ef' : '#fff', fontSize: 12 }}><input type="checkbox" checked={data.days.includes(s)} onChange={()=>toggleArr('days', s)} /> {s}</label>))}</div>
              </Field>
              <Field label="Preferred Timings" required error={errors.timings}><input className="input-control" placeholder="e.g. 5 PM - 7 PM" value={data.timings} onChange={(e)=>set('timings', e.target.value)} /></Field>
              <Field label="Additional Requirements (optional)"><textarea className="textarea-control" rows="2" value={data.notes} onChange={(e)=>set('notes', e.target.value)} /></Field>
            </>
          )}
          <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
            {step > 1 ? <Button variant="secondary" onClick={prev}>Previous</Button> : null}
            <Button onClick={next}>{step === 3 ? 'Continue to Payment' : 'Next'}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
