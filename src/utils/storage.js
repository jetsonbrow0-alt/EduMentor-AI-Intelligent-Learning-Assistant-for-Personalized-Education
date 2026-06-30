// Local Storage Helper for EduMentor AI

const KEYS = {
  TASKS: 'edumentor_tasks',
  SUBJECTS: 'edumentor_subjects',
  SETTINGS: 'edumentor_settings',
  QUIZ_HISTORY: 'edumentor_quiz_history',
  STREAK: 'edumentor_streak',
};

// Realistic mock data for first-time use
const DEFAULT_SUBJECTS = [
  { id: '1', name: 'Mathematics', hoursPlanned: 12, color: 'from-blue-500 to-indigo-600', examDate: '2026-07-15' },
  { id: '2', name: 'Science & Physics', hoursPlanned: 8, color: 'from-cyan-400 to-blue-500', examDate: '2026-07-18' },
  { id: '3', name: 'Computer Science', hoursPlanned: 6, color: 'from-emerald-400 to-teal-500', examDate: '2026-07-20' },
  { id: '4', name: 'World History', hoursPlanned: 4, color: 'from-orange-400 to-amber-500', examDate: '2026-07-25' },
];

const DEFAULT_TASKS = [
  { id: 't1', title: 'Complete calculus integration worksheet', subjectId: '1', date: new Date().toISOString().split('T')[0], duration: 1.5, completed: false, priority: 'High' },
  { id: 't2', title: 'Revise electrostatics notes and formulas', subjectId: '2', date: new Date().toISOString().split('T')[0], duration: 1.0, completed: true, priority: 'Medium' },
  { id: 't3', title: 'Code binary search tree implementation', subjectId: '3', date: new Date().toISOString().split('T')[0], duration: 2.0, completed: false, priority: 'High' },
  { id: 't4', title: 'Read French Revolution chapters 3-4', subjectId: '4', date: new Date(Date.now() - 86400000).toISOString().split('T')[0], duration: 1.0, completed: true, priority: 'Low' },
  { id: 't5', title: 'Practice math algebra mock test questions', subjectId: '1', date: new Date(Date.now() - 86400000).toISOString().split('T')[0], duration: 2.0, completed: true, priority: 'High' },
  { id: 't6', title: 'Read OOP fundamentals module', subjectId: '3', date: new Date(Date.now() - 172800000).toISOString().split('T')[0], duration: 1.0, completed: true, priority: 'Medium' }
];

const DEFAULT_QUIZ_HISTORY = [
  { id: 'q1', subject: 'Mathematics', difficulty: 'Medium', score: 80, date: new Date(Date.now() - 345600000).toISOString().split('T')[0], totalQuestions: 10, correctAnswers: 8 },
  { id: 'q2', subject: 'Science & Physics', difficulty: 'Easy', score: 90, date: new Date(Date.now() - 259200000).toISOString().split('T')[0], totalQuestions: 10, correctAnswers: 9 },
  { id: 'q3', subject: 'Computer Science', difficulty: 'Hard', score: 70, date: new Date(Date.now() - 172800000).toISOString().split('T')[0], totalQuestions: 10, correctAnswers: 7 },
  { id: 'q4', subject: 'World History', difficulty: 'Medium', score: 100, date: new Date().toISOString().split('T')[0], totalQuestions: 10, correctAnswers: 10 },
];

const DEFAULT_STREAK = {
  count: 5,
  lastActive: new Date().toISOString().split('T')[0],
};

const DEFAULT_SETTINGS = {
  studentName: 'Alex Mercer',
  dailyGoalHours: 4,
  darkMode: false,
};

const getFromStorage = (key, defaultValue) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (e) {
    console.error(`Error loading from local storage for key ${key}:`, e);
    return defaultValue;
  }
};

const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error saving to local storage for key ${key}:`, e);
  }
};

export const storage = {
  // Load tasks
  getTasks: () => getFromStorage(KEYS.TASKS, DEFAULT_TASKS),
  saveTasks: (tasks) => saveToStorage(KEYS.TASKS, tasks),

  // Load subjects
  getSubjects: () => getFromStorage(KEYS.SUBJECTS, DEFAULT_SUBJECTS),
  saveSubjects: (subjects) => saveToStorage(KEYS.SUBJECTS, subjects),

  // Load settings
  getSettings: () => getFromStorage(KEYS.SETTINGS, DEFAULT_SETTINGS),
  saveSettings: (settings) => saveToStorage(KEYS.SETTINGS, settings),

  // Load quiz history
  getQuizHistory: () => getFromStorage(KEYS.QUIZ_HISTORY, DEFAULT_QUIZ_HISTORY),
  saveQuizHistory: (history) => saveToStorage(KEYS.QUIZ_HISTORY, history),

  // Load and update study streak
  getStreak: () => {
    const streak = getFromStorage(KEYS.STREAK, DEFAULT_STREAK);
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    if (streak.lastActive === today) {
      return streak;
    } else if (streak.lastActive === yesterday) {
      // Just keep count as is until user performs a task or quiz
      return streak;
    } else {
      // Streak broken! Reset to 0 (or 1 if active today)
      // For UX we check if they broke it. If it was more than 1 day ago, reset.
      const diffTime = Math.abs(new Date(today) - new Date(streak.lastActive));
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays > 1) {
        streak.count = 0;
        saveToStorage(KEYS.STREAK, streak);
      }
      return streak;
    }
  },
  
  incrementStreak: () => {
    const streak = getFromStorage(KEYS.STREAK, DEFAULT_STREAK);
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    if (streak.lastActive === yesterday) {
      streak.count += 1;
      streak.lastActive = today;
      saveToStorage(KEYS.STREAK, streak);
    } else if (streak.lastActive !== today) {
      streak.count = 1;
      streak.lastActive = today;
      saveToStorage(KEYS.STREAK, streak);
    }
    return streak;
  },
};
