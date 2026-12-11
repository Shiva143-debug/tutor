import React from 'react';
import { useNavigate } from 'react-router-dom';
import Stepper from '../../components/Stepper';
import Field from '../../components/Field';
import Button from '../../components/Button';
import { BOARDS, CLASSES, SUBJECTS, DAYS, MODES } from '../../utils/constants';
import { api } from '../../services/api';
import '../Registration.css';

const steps = ['Personal Information', 'Academic Information', 'Tuition Requirements', 'Payment'];
const stepMeta = {
  1: { icon: 'pi pi-user', title: 'Step 1: Personal Information', note: 'Tell us about the student and guardian.' },
  2: { icon: 'pi pi-graduation-cap', title: 'Step 2: Academic Information', note: 'School and board details help us match better.' },
  3: { icon: 'pi pi-sliders-h', title: 'Step 3: Tuition Requirements', note: 'Choose subjects, schedule, and learning preferences.' },
};

const validationRules = {
  1: (d) => {
    const e = {};
    if (!d.studentName.trim()) e.studentName = 'Required';
    if (!d.parentName.trim()) e.parentName = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = 'Valid email required';
    if (!/^\d{10}$/.test(d.studentMobile)) e.studentMobile = '10 digit mobile required';
    if (!/^\d{10}$/.test(d.parentMobile)) e.parentMobile = '10 digit mobile required';
    if (!d.gender) e.gender = 'Required';
    if (!d.dob) e.dob = 'Required';
    if (!d.address.trim()) e.address = 'Required';
    if (!d.city.trim()) e.city = 'Required';
    if (!d.state.trim()) e.state = 'Required';
    return e;
  },
  2: (d) => {
    const e = {};
    if (!d.currentClass) e.currentClass = 'Required';
    if (!d.board) e.board = 'Required';
    if (!d.schoolName.trim()) e.schoolName = 'Required';
    return e;
  },
  3: (d) => {
    const e = {};
    if (!d.subjects.length) e.subjects = 'Select at least one subject';
    if (!d.teachingMode) e.teachingMode = 'Required';
    if (!d.days.length) e.days = 'Select at least one day';
    if (!d.timings.trim()) e.timings = 'Required';
    return e;
  },
};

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
  const digitsOnly = (value) => value.replace(/\D/g, '').slice(0, 10);

  const handleBlur = (event) => {
    const name = event.target.name;
    if (!name) return;
    const stepErrors = validationRules[step](data);
    setErrors((previous) => {
      const next = { ...previous };
      if (stepErrors[name]) next[name] = stepErrors[name];
      else delete next[name];
      return next;
    });
  };

  const handleInput = (event) => {
    const name = event.target.name;
    if (!name) return;
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
  };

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

  const next = async () => {
    const stepErrors = validationRules[step](data);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length) return;
    if (step < steps.length - 1) {
      setStep((s) => s + 1);
      return;
    }
    console.log('[Student Registration Submit]', data);
    // TODO: connect backend later
    await api.registerStudent(data);
    navigate('/student/payment', { state: { data } });
  };

  const prev = () => setStep((s) => Math.max(1, s - 1));
  const meta = stepMeta[step];

  return (
    <div className="registration-page wizard-page">
      <div className="container registration-container wizard-container">
        <div className="wizard-top">
          <div className="wizard-title">
            <span className="eyebrow">Student enrolment</span>
            <h1 className="section-title">Find Your Ideal Tutor</h1>
          </div>
          <Stepper steps={steps} current={step} />
        </div>

        <div className="wizard-card card">
          <div className="wizard-card-head">
            <span className={`wizard-step-icon ${meta.icon}`} />
            <div>
              <h2>{meta.title}</h2>
              <p>{meta.note}</p>
            </div>
            <span className="wizard-step-count">Step {step} of {steps.length}</span>
          </div>

          <div className="wizard-step-content" key={step} onBlur={handleBlur} onChange={handleInput}>
            {step === 1 && (
              <>
                <div className="student-photo-upload">
                  <div className="student-photo-preview">
                    {data.photoDataUrl ? <img src={data.photoDataUrl} alt="Student profile preview" /> : <i className="pi pi-user" />}
                  </div>
                  <div className="photo-upload-copy">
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
                <div className="form-grid">
                  <Field label="Student Name" required error={errors.studentName}><input name="studentName" className="input-control" value={data.studentName} onChange={(e)=>set('studentName', e.target.value)} placeholder="Full name" /></Field>
                  <Field label="Parent/Guardian Name" required error={errors.parentName}><input name="parentName" className="input-control" value={data.parentName} onChange={(e)=>set('parentName', e.target.value)} placeholder="Guardian name" /></Field>
                  <Field label="Email" required error={errors.email}><input name="email" className="input-control" type="email" value={data.email} onChange={(e)=>set('email', e.target.value)} placeholder="name@example.com" /></Field>
                  <Field label="Student Mobile" required error={errors.studentMobile}><input name="studentMobile" className="input-control" inputMode="numeric" pattern="[0-9]*" maxLength={10} value={data.studentMobile} onChange={(e)=>set('studentMobile', digitsOnly(e.target.value))} placeholder="10-digit number" /></Field>
                  <Field label="Parent Mobile" required error={errors.parentMobile}><input name="parentMobile" className="input-control" inputMode="numeric" pattern="[0-9]*" maxLength={10} value={data.parentMobile} onChange={(e)=>set('parentMobile', digitsOnly(e.target.value))} placeholder="10-digit number" /></Field>
                  <Field label="Date of Birth" required error={errors.dob}><input name="dob" className="input-control" type="date" value={data.dob} onChange={(e)=>set('dob', e.target.value)} /></Field>
                  <Field label="City" required error={errors.city}><input name="city" className="input-control" value={data.city} onChange={(e)=>set('city', e.target.value)} placeholder="City" /></Field>
                  <Field label="State" required error={errors.state}><input name="state" className="input-control" value={data.state} onChange={(e)=>set('state', e.target.value)} placeholder="State" /></Field>
                  <Field label="Address" required error={errors.address}><input name="address" className="input-control" value={data.address} onChange={(e)=>set('address', e.target.value)} placeholder="Full address" /></Field>
                  <Field label="Gender" required error={errors.gender}><select name="gender" className="select-control" value={data.gender} onChange={(e)=>set('gender', e.target.value)}><option value="">Select</option><option>Female</option><option>Male</option><option>Other</option></select></Field>
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <div className="form-grid form-grid-3">
                  <Field label="Class" required error={errors.currentClass}><select name="currentClass" className="select-control" value={data.currentClass} onChange={(e)=>set('currentClass', e.target.value)}><option value="">Select</option>{CLASSES.map(c => <option key={c}>{c}</option>)}</select></Field>
                  <Field label="School Name" required error={errors.schoolName}><input name="schoolName" className="input-control" value={data.schoolName} onChange={(e)=>set('schoolName', e.target.value)} placeholder="School name" /></Field>
                  <Field label="Board / Curriculum" required error={errors.board}><select name="board" className="select-control" value={data.board} onChange={(e)=>set('board', e.target.value)}><option value="">Select</option>{BOARDS.map(c => <option key={c}>{c}</option>)}</select></Field>
                </div>
                <div className="form-section-label"><i className="pi pi-info-circle" /> Academic details are used to shortlist the right tutor</div>
              </>
            )}
            {step === 3 && (
              <>
                <Field label="Required Subjects" required error={errors.subjects}>
                  <div className="chip-grid">{SUBJECTS.map(s => (<label key={s} className="chip-option"><input type="checkbox" name="subjects" checked={data.subjects.includes(s)} onChange={()=>toggleArr('subjects', s)} /> {s}</label>))}</div>
                </Field>
                <div className="form-grid">
                  <Field label="Teaching Mode" required error={errors.teachingMode}><select name="teachingMode" className="select-control" value={data.teachingMode} onChange={(e)=>set('teachingMode', e.target.value)}><option value="">Select</option>{MODES.map(c => <option key={c}>{c}</option>)}</select></Field>
                  <Field label="Preferred location to find tutor (area/city)"><input name="preferredTutorLocation" className="input-control" value={data.preferredTutorLocation} onChange={(e)=>set('preferredTutorLocation', e.target.value)} placeholder="e.g. Park Street, Kolkata or Online" /></Field>
                </div>
                <Field label="Available Days" required error={errors.days}>
                  <div className="chip-grid">{DAYS.map(s => (<label key={s} className="chip-option"><input type="checkbox" name="days" checked={data.days.includes(s)} onChange={()=>toggleArr('days', s)} /> {s}</label>))}</div>
                </Field>
                <div className="form-grid">
                  <Field label="Preferred Timings" required error={errors.timings}><input name="timings" className="input-control" placeholder="e.g. 5 PM - 7 PM" value={data.timings} onChange={(e)=>set('timings', e.target.value)} /></Field>
                  <Field label="Additional Requirements (optional)"><textarea name="notes" className="textarea-control" rows="2" value={data.notes} onChange={(e)=>set('notes', e.target.value)} placeholder="Anything else we should know?" /></Field>
                </div>
              </>
            )}
          </div>

          <div className="wizard-actions">
            <span className="wizard-hint"><i className="pi pi-lock" /> Your details are saved securely</span>
            <div>
              {step > 1 ? <Button variant="secondary" onClick={prev}><i className="pi pi-arrow-left" /> Previous</Button> : null}
              <Button onClick={next}>{step === 3 ? 'Continue to Payment' : 'Next'} <i className="pi pi-arrow-right" /></Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
