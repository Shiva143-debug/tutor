import { loadJSON, saveJSON, nowISO, makeId } from '../utils/storage';
import { CONFIG } from '../utils/constants';

const KEYS = {
  teachers: 'tutor_teachers',
  students: 'tutor_students',
  payments: 'tutor_payments',
  auth: 'tutor_auth',
  settings: 'tutor_settings',
};

const seed = () => {
  if (!localStorage.getItem(KEYS.settings)) {
    saveJSON(KEYS.settings, {
      teacherFee: CONFIG.teacherRegistrationFee,
      studentFee: CONFIG.studentRegistrationFee,
    });
  }
  if (!localStorage.getItem(KEYS.teachers)) {
    saveJSON(KEYS.teachers, [
      {
        id: 'T-1001',
        fullName: 'Asha Verma',
        email: 'asha.verma@example.com',
        mobile: '9876543210',
        subjects: ['Mathematics', 'Physics'],
        classesFrom: 'Class 8',
        classesTo: 'Class 12',
        teachingMode: 'Online',
        paymentStatus: 'Paid',
        status: 'Active',
        createdAt: nowISO(),
      },
    ]);
  }
  if (!localStorage.getItem(KEYS.students)) {
    saveJSON(KEYS.students, [
      {
        id: 'S-1001',
        studentName: 'Rohan Mehta',
        parentName: 'Pooja Mehta',
        email: 'pooja.mehta@example.com',
        mobile: '9876501234',
        currentClass: 'Class 10',
        subjects: ['Mathematics', 'Science'],
        teachingMode: 'Both',
        paymentStatus: 'Paid',
        status: 'Active',
        createdAt: nowISO(),
      },
    ]);
  }
  if (!localStorage.getItem(KEYS.payments)) {
    saveJSON(KEYS.payments, [
      { id: 'TXN-2001', regId: 'T-1001', name: 'Asha Verma', userType: 'Teacher', amount: 999, method: 'UPI', status: 'Success', date: nowISO() },
      { id: 'TXN-2002', regId: 'S-1001', name: 'Rohan Mehta', userType: 'Student', amount: 499, method: 'Card', status: 'Success', date: nowISO() },
    ]);
  }
};

seed();

export const dataStore = {
  getSettings: () => loadJSON(KEYS.settings, { teacherFee: CONFIG.teacherRegistrationFee, studentFee: CONFIG.studentRegistrationFee }),
  saveSettings: (s) => saveJSON(KEYS.settings, s),

  getTeachers: () => loadJSON(KEYS.teachers, []),
  saveTeachers: (list) => saveJSON(KEYS.teachers, list),
  addTeacher: (payload) => {
    const list = loadJSON(KEYS.teachers, []);
    const item = { ...payload, id: makeId('T'), status: 'Active', paymentStatus: payload.paymentStatus || 'Pending', createdAt: nowISO() };
    list.unshift(item);
    saveJSON(KEYS.teachers, list);
    return item;
  },
  updateTeacher: (id, patch) => {
    const list = loadJSON(KEYS.teachers, []);
    const next = list.map((x) => (x.id === id ? { ...x, ...patch } : x));
    saveJSON(KEYS.teachers, next);
  },

  getStudents: () => loadJSON(KEYS.students, []),
  saveStudents: (list) => saveJSON(KEYS.students, list),
  addStudent: (payload) => {
    const list = loadJSON(KEYS.students, []);
    const item = { ...payload, id: makeId('S'), status: 'Active', paymentStatus: payload.paymentStatus || 'Pending', createdAt: nowISO() };
    list.unshift(item);
    saveJSON(KEYS.students, list);
    return item;
  },
  updateStudent: (id, patch) => {
    const list = loadJSON(KEYS.students, []);
    const next = list.map((x) => (x.id === id ? { ...x, ...patch } : x));
    saveJSON(KEYS.students, next);
  },

  getPayments: () => loadJSON(KEYS.payments, []),
  addPayment: (payload) => {
    const list = loadJSON(KEYS.payments, []);
    const item = { ...payload, id: makeId('TXN'), date: nowISO() };
    list.unshift(item);
    saveJSON(KEYS.payments, list);
    return item;
  },
};
