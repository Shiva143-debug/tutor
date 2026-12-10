import { useLocation, useNavigate } from 'react-router-dom';
import Stepper from '../../components/Stepper';
import Button from '../../components/Button';
import PaymentWizard from '../../components/PaymentWizard';
import { useAppData } from '../../context/AppContext';

export default function TeacherPayment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { settings, addTeacher, addPayment } = useAppData();
  const data = location.state?.data;
  const fee = settings?.teacherFee || 999;

  if (!data) {
    return (
      <div className="registration-page"><div className="container">
        <div className="card" style={{ padding: 20 }}>
          <h2 style={{ color: 'var(--navy)', marginTop: 0 }}>Missing enrolment data</h2>
          <p style={{ fontSize: 13 }}>Please start teacher enrolment again.</p>
          <Button onClick={() => navigate('/teacher/enrollment')}>Go to Teacher Enrolment</Button>
        </div>
      </div></div>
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
    <div className="registration-page teacher-payment-page">
      <div className="container registration-container">
        <div className="teacher-payment-heading">
          <div>
            <span className="eyebrow">Teacher payment</span>
            <h1 className="section-title">Complete your teacher onboarding</h1>
            <p>Review your submitted profile, choose a payment method, and finish in one secure step.</p>
          </div>
          <Stepper steps={['Personal Information', 'Qualifications & Preferences', 'Payment']} current={3} />
        </div>
        <PaymentWizard role="Teacher" data={data} fee={fee} onPay={payNow} stepNumber={3} />
      </div>
    </div>
  );
}
