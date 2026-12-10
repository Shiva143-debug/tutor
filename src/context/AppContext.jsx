import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { dataStore } from '../services/dataStore';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [payments, setPayments] = useState([]);
  const [settings, setSettings] = useState({ teacherFee: 999, studentFee: 499 });

  const refresh = () => {
    setTeachers(dataStore.getTeachers());
    setStudents(dataStore.getStudents());
    setPayments(dataStore.getPayments());
    setSettings(dataStore.getSettings());
  };

  useEffect(() => { refresh(); }, []);

  const value = useMemo(() => ({
    teachers, students, payments, settings,
    refresh,
    addTeacher: (p) => { const r = dataStore.addTeacher(p); refresh(); return r; },
    updateTeacher: (id, p) => { dataStore.updateTeacher(id, p); refresh(); },
    addStudent: (p) => { const r = dataStore.addStudent(p); refresh(); return r; },
    updateStudent: (id, p) => { dataStore.updateStudent(id, p); refresh(); },
    addPayment: (p) => { const r = dataStore.addPayment(p); refresh(); return r; },
    saveSettings: (s) => { dataStore.saveSettings(s); refresh(); },
  }), [teachers, students, payments, settings]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useAppData = () => useContext(AppContext);
