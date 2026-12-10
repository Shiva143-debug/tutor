import { useLocation, useNavigate } from 'react-router-dom';
import Stepper from '../../components/Stepper';
import Button from '../../components/Button';
import PaymentWizard from '../../components/PaymentWizard';
import { useAppData } from '../../context/AppContext';

export default function StudentPayment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { settings, addStudent, addPayment } = useAppData();
  const data = location.state?.data;
  const fee = settings?.studentFee || 499;

  if (!data) {
    return (
      <div className="registration-page"><div className="container">
        <div className="card" style={{ padding: 20 }}>
          <h2 style={{ color: 'var(--navy)', marginTop: 0 }}>Missing enrolment data</h2>
          <Button onClick={() => navigate('/student/enrollment')}>Go to Student Enrolment</Button>
        </div>
      </div></div>
    );
  }

  const payNow = async (method) => {
    console.log('[StudentPayment] paying', { method, fee, data });
    await new Promise(r => setTimeout(r, 900));
    const student = addStudent({
      studentName: data.studentName,
      parentName: data.parentName,
      email: data.email,
      mobile: data.studentMobile,
      currentClass: data.currentClass,
      subjects: data.subjects,
      teachingMode: data.teachingMode,
      paymentStatus: 'Paid',
      raw: data,
    });
    addPayment({ regId: student.id, name: data.studentName, userType: 'Student', amount: fee, method, status: 'Success' });
    navigate('/student/success', { state: { type: 'Student', id: student.id, amount: fee, method, className: data.currentClass, subjects: data.subjects } });
  };

  return (
    <div className="registration-page">
      <div className="container registration-container" style={{ maxWidth: 1100 }}>
        <span className="eyebrow">Student payment</span>
        <h1 className="section-title">Complete Student Registration Payment</h1>
        <Stepper steps={['Personal Information', 'Academic Information', 'Tuition Requirements', 'Payment']} current={4} />
        <PaymentWizard role="Student" data={data} fee={fee} onPay={payNow} stepNumber={4} />
      </div>
    </div>
  );
}
