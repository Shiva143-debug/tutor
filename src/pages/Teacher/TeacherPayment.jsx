import { useLocation, useNavigate } from 'react-router-dom';
import Stepper from '../../components/Stepper';
import Button from '../../components/Button';
import PaymentWizard from '../../components/PaymentWizard';
import { useAppData } from '../../context/AppContext';
import '../Registration.css';

const steps = ['Personal Information', 'Qualifications & Preferences', 'Payment'];

export default function TeacherPayment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { settings, addTeacher, addPayment } = useAppData();
  const data = location.state?.data;
  const fee = settings?.teacherFee || 999;

  if (!data) {
    return (
      <div className="registration-page wizard-page teacher-payment-page">
        <div className="container wizard-container">
          <div className="wizard-card card" style={{ alignItems: 'center', justifyContent: 'center', gap: 12 }}>
            <span className="wizard-step-icon pi pi-exclamation-triangle" />
            <h2 style={{ color: 'var(--navy)', margin: 0 }}>Missing enrolment data</h2>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>Please start teacher enrolment again.</p>
            <Button onClick={() => navigate('/teacher/enrollment')}>Go to Teacher Enrolment</Button>
          </div>
        </div>
      </div>
    );
  }

  const payNow = async (method) => {
    console.log('[TeacherPayment] paying', { method, fee, data });
    await new Promise(r => setTimeout(r, 900));
    const teacher = addTeacher({
      fullName: data.fullName,
      email: data.email,
      mobile: data.mobile,
      subjects: data.subjects,
      classesFrom: data.classesFrom,
      classesTo: data.classesTo,
      teachingMode: data.teachingMode,
      paymentStatus: 'Paid',
      raw: data,
    });
    addPayment({ regId: teacher.id, name: data.fullName, userType: 'Teacher', amount: fee, method, status: 'Success' });
    navigate('/teacher/success', { state: { type: 'Teacher', id: teacher.id, amount: fee, method } });
  };

  return (
    <div className="registration-page wizard-page payment-wizard-page teacher-payment-page">
      <div className="container wizard-container">
        <div className="wizard-top">
          <div className="wizard-title">
            <span className="eyebrow">Teacher payment</span>
            <h1 className="section-title">Complete your teacher onboarding</h1>
          </div>
          <Stepper steps={steps} current={3} />
        </div>
        <PaymentWizard role="Teacher" data={data} fee={fee} onPay={payNow} stepNumber={3} />
      </div>
    </div>
  );
}
