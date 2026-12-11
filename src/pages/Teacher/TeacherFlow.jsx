import React from 'react';
import { useNavigate } from 'react-router-dom';
import Stepper from '../../components/Stepper';
import Field from '../../components/Field';
import Button from '../../components/Button';
import { BOARDS, CLASSES, SUBJECTS, DAYS, MODES } from '../../utils/constants';
import { api } from '../../services/api';
import '../Registration.css';

const steps = ['Personal Information', 'Qualifications & Preferences', 'Payment'];
const stepMeta = {
  1: { icon: 'pi pi-user', title: 'Step 1: Personal Information', note: 'Tell us a little about yourself.' },
  2: { icon: 'pi pi-graduation-cap', title: 'Step 2: Qualifications & Preferences', note: 'Share your teaching experience and availability.' },
};

const validationRules = {
  1: (d) => {
    const e = {};
    if (!d.fullName.trim()) e.fullName = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = 'Valid email required';
    if (!/^\d{10}$/.test(d.mobile)) e.mobile = '10 digit mobile required';
    if (d.altMobile && !/^\d{10}$/.test(d.altMobile)) e.altMobile = '10 digit mobile required';
    if (!d.gender) e.gender = 'Required';
    if (!d.dob) e.dob = 'Required';
    if (!d.address.trim()) e.address = 'Required';
    if (!d.city.trim()) e.city = 'Required';
    if (!d.state.trim()) e.state = 'Required';
    return e;
  },
  2: (d) => {
    const e = {};
    if (!d.qualification.trim()) e.qualification = 'Required';
    if (!d.college.trim()) e.college = 'Required';
    if (!d.experience.trim()) e.experience = 'Required';
    if (!d.subjects.length) e.subjects = 'Select at least one subject';
    if (!d.board.length) e.board = 'Select at least one board/curriculum';
    if (!d.classesFrom) e.classesFrom = 'Required';
    if (!d.classesTo) e.classesTo = 'Required';
    if (d.classesFrom && d.classesTo && CLASSES.indexOf(d.classesFrom) > CLASSES.indexOf(d.classesTo)) e.classesTo = 'To class must be same or after From class';
    if (!d.teachingMode) e.teachingMode = 'Required';
    if (!d.days.length) e.days = 'Select at least one day';
    if (!d.timings.trim()) e.timings = 'Required';
    return e;
  },
};

export default function TeacherFlow() {
  const navigate = useNavigate();
  const [step, setStep] = React.useState(1);
  const [data, setData] = React.useState({
    fullName: '', email: '', mobile: '', altMobile: '', gender: '', dob: '',
    address: '', city: '', state: '', qualification: '', college: '', experience: '', specialization: '',
    subjects: [], languages: '', board: [], classesFrom: '', classesTo: '', teachingMode: '', preferredTeachingLocation: '',
    days: [], timings: '', feeExpected: '', photoDataUrl: '', photoName: '',
  });
  const [errors, setErrors] = React.useState({});
  const [photoError, setPhotoError] = React.useState('');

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
    console.log('[Teacher Registration Submit]', data);
    // TODO: connect backend later
    await api.registerTeacher(data);
    navigate('/teacher/payment', { state: { data } });
  };

  const prev = () => setStep((s) => Math.max(1, s - 1));
  const meta = stepMeta[step];

  return (
    <div className="registration-page wizard-page">
      <div className="container registration-container wizard-container">
        <div className="wizard-top">
          <div className="wizard-title">
            <span className="eyebrow">Teacher enrolment</span>
            <h1 className="section-title">Teach with BrightPath</h1>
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
                    {data.photoDataUrl ? <img src={data.photoDataUrl} alt="Teacher profile preview" /> : <i className="pi pi-user" />}
                  </div>
                  <div className="photo-upload-copy">
                    <strong>Teacher profile image <small>(optional)</small></strong>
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
                  <Field label="Full Name" required error={errors.fullName}><input name="fullName" className="input-control" value={data.fullName} onChange={(e)=>set('fullName', e.target.value)} placeholder="Full name" /></Field>
                  <Field label="Email" required error={errors.email}><input name="email" className="input-control" type="email" value={data.email} onChange={(e)=>set('email', e.target.value)} placeholder="name@example.com" /></Field>
                  <Field label="Mobile Number" required error={errors.mobile}><input name="mobile" className="input-control" inputMode="numeric" pattern="[0-9]*" maxLength={10} value={data.mobile} onChange={(e)=>set('mobile', digitsOnly(e.target.value))} placeholder="10-digit number" /></Field>
                  <Field label="Alternate Mobile (optional)" error={errors.altMobile}><input name="altMobile" className="input-control" inputMode="numeric" pattern="[0-9]*" maxLength={10} value={data.altMobile} onChange={(e)=>set('altMobile', digitsOnly(e.target.value))} placeholder="10-digit number" /></Field>
                  <Field label="Date of Birth" required error={errors.dob}><input name="dob" className="input-control" type="date" value={data.dob} onChange={(e)=>set('dob', e.target.value)} /></Field>
                  <Field label="Gender" required error={errors.gender}><select name="gender" className="select-control" value={data.gender} onChange={(e)=>set('gender', e.target.value)}><option value="">Select</option><option>Female</option><option>Male</option><option>Other</option></select></Field>
                  <Field label="City" required error={errors.city}><input name="city" className="input-control" value={data.city} onChange={(e)=>set('city', e.target.value)} placeholder="City" /></Field>
                  <Field label="State" required error={errors.state}><input name="state" className="input-control" value={data.state} onChange={(e)=>set('state', e.target.value)} placeholder="State" /></Field>
                  <Field label="Address" required error={errors.address}><input name="address" className="input-control" value={data.address} onChange={(e)=>set('address', e.target.value)} placeholder="Full address" /></Field>
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <div className="form-grid">
                  <Field label="Highest Qualification" required error={errors.qualification}><input name="qualification" className="input-control" value={data.qualification} onChange={(e)=>set('qualification', e.target.value)} placeholder="e.g. M.Sc" /></Field>
                  <Field label="College / University" required error={errors.college}><input name="college" className="input-control" value={data.college} onChange={(e)=>set('college', e.target.value)} placeholder="University name" /></Field>
                  <Field label="Specialization"><input name="specialization" className="input-control" value={data.specialization} onChange={(e)=>set('specialization', e.target.value)} placeholder="e.g. Applied Mathematics" /></Field>
                  <Field label="Experience (years)" required error={errors.experience}><input name="experience" className="input-control" type="number" value={data.experience} onChange={(e)=>set('experience', e.target.value)} placeholder="Years of teaching" /></Field>
                </div>
                <div className="form-section-label"><i className="pi pi-book" /> Subjects &amp; boards you can teach</div>
                <Field label="Subjects" required error={errors.subjects}>
                  <div className="chip-grid">{SUBJECTS.map(s => (<label key={s} className="chip-option"><input type="checkbox" name="subjects" checked={data.subjects.includes(s)} onChange={()=>toggleArr('subjects', s)} /> {s}</label>))}</div>
                </Field>
                <Field label="Board / Curriculum" required error={errors.board}>
                  <div className="chip-grid">{BOARDS.map(s => (<label key={s} className="chip-option"><input type="checkbox" name="board" checked={data.board.includes(s)} onChange={()=>toggleArr('board', s)} /> {s}</label>))}</div>
                </Field>
                <div className="form-grid form-grid-3">
                  <Field label="From Class" required error={errors.classesFrom}><select name="classesFrom" className="select-control" value={data.classesFrom} onChange={(e)=>set('classesFrom', e.target.value)}><option value="">Select</option>{CLASSES.map(c => <option key={c}>{c}</option>)}</select></Field>
                  <Field label="To Class" required error={errors.classesTo}><select name="classesTo" className="select-control" value={data.classesTo} onChange={(e)=>set('classesTo', e.target.value)}><option value="">Select</option>{CLASSES.map(c => <option key={c}>{c}</option>)}</select></Field>
                  <Field label="Teaching Mode" required error={errors.teachingMode}><select name="teachingMode" className="select-control" value={data.teachingMode} onChange={(e)=>set('teachingMode', e.target.value)}><option value="">Select</option>{MODES.map(c => <option key={c}>{c}</option>)}</select></Field>
                </div>
                <div className="form-grid">
                  <Field label="Languages you can teach/speak"><input name="languages" className="input-control" placeholder="e.g. English, Hindi" value={data.languages} onChange={(e)=>set('languages', e.target.value)} /></Field>
                  <Field label="Preferred teaching location"><input name="preferredTeachingLocation" className="input-control" placeholder="e.g. Kolkata, Salt Lake / Online" value={data.preferredTeachingLocation} onChange={(e)=>set('preferredTeachingLocation', e.target.value)} /></Field>
                </div>
                <Field label="Available Days" required error={errors.days}>
                  <div className="chip-grid">{DAYS.map(s => (<label key={s} className="chip-option"><input type="checkbox" name="days" checked={data.days.includes(s)} onChange={()=>toggleArr('days', s)} /> {s}</label>))}</div>
                </Field>
                <div className="form-grid">
                  <Field label="Preferred Timings" required error={errors.timings}><input name="timings" className="input-control" placeholder="e.g. 4 PM - 7 PM" value={data.timings} onChange={(e)=>set('timings', e.target.value)} /></Field>
                  <Field label="Expected Fee (optional)"><input name="feeExpected" className="input-control" value={data.feeExpected} onChange={(e)=>set('feeExpected', e.target.value)} placeholder="Amount in INR" /></Field>
                </div>
              </>
            )}
          </div>

          <div className="wizard-actions">
            <span className="wizard-hint"><i className="pi pi-lock" /> Your details are saved securely</span>
            <div>
              {step > 1 ? <Button variant="secondary" onClick={prev}><i className="pi pi-arrow-left" /> Previous</Button> : null}
              <Button onClick={next}>{step === 2 ? 'Continue to Payment' : 'Next'} <i className="pi pi-arrow-right" /></Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
