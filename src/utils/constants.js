export const CONFIG = {
  teacherRegistrationFee: 999,
  studentRegistrationFee: 499,
  currency: 'INR',
};

export const CLASSES = [
  'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6',
  'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12',
];

export const BOARDS = ['CBSE', 'ICSE', 'State Board', 'IB', 'Cambridge', 'Other'];

export const SUBJECTS = [
  'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Hindi',
  'Science', 'Social Science', 'Computer Science', 'Economics', 'Accountancy', 'Business Studies',
];

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const MODES = ['Online', 'Offline', 'Both'];

export const getById = (arr, id) => arr.find((x) => x.id === id);
