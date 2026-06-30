import React, { createContext, useState, useEffect, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { storage } from './utils/storage';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import StudyPlanner from './pages/StudyPlanner';
import QuizPage from './pages/QuizPage';
import ProgressPage from './pages/ProgressPage';

// Create Global App Context
const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

// Dashboard Layout wrapper
const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex flex-1 pt-16">
        <Sidebar isOpen={sidebarOpen} />
        <main className={`flex-1 transition-all duration-300 p-4 md:p-8 overflow-x-hidden ${sidebarOpen ? 'md:pl-64' : 'md:pl-20'}`}>
          <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
            {children}
          </div>
        </main>
      </div>
      <Footer isDashboard={true} sidebarOpen={sidebarOpen} />
    </div>
  );
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [quizHistory, setQuizHistory] = useState([]);
  const [streak, setStreak] = useState({ count: 0, lastActive: '' });
  const [settings, setSettings] = useState({ studentName: '', dailyGoalHours: 4 });
  const [darkMode, setDarkMode] = useState(false);

  // Initialize and load data from local storage
  useEffect(() => {
    const loadedTasks = storage.getTasks();
    const loadedSubjects = storage.getSubjects();
    const loadedQuizHistory = storage.getQuizHistory();
    const loadedStreak = storage.getStreak();
    const loadedSettings = storage.getSettings();

    setTasks(loadedTasks);
    setSubjects(loadedSubjects);
    setQuizHistory(loadedQuizHistory);
    setStreak(loadedStreak);
    setSettings(loadedSettings);
    setDarkMode(loadedSettings.darkMode || false);

    // Apply dark mode on initial load
    if (loadedSettings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Update localStorage when tasks change
  const saveTasks = (newTasks) => {
    setTasks(newTasks);
    storage.saveTasks(newTasks);
  };

  // Update localStorage when subjects change
  const saveSubjects = (newSubjects) => {
    setSubjects(newSubjects);
    storage.saveSubjects(newSubjects);
  };

  // Toggle Dark Mode
  const toggleDarkMode = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    const updatedSettings = { ...settings, darkMode: nextMode };
    setSettings(updatedSettings);
    storage.saveSettings(updatedSettings);

    if (nextMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Update Student settings
  const updateSettings = (newSettings) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    storage.saveSettings(updated);
  };

  // Task Actions
  const addTask = (task) => {
    const newTasks = [task, ...tasks];
    saveTasks(newTasks);
    // Check and update streak when user adds tasks/takes actions
    const newStreak = storage.incrementStreak();
    setStreak(newStreak);
  };

  const deleteTask = (taskId) => {
    const newTasks = tasks.filter(t => t.id !== taskId);
    saveTasks(newTasks);
  };

  const toggleTaskComplete = (taskId) => {
    const newTasks = tasks.map(t => {
      if (t.id === taskId) {
        const completed = !t.completed;
        // Trigger streak increment if completing a task
        if (completed) {
          const newStreak = storage.incrementStreak();
          setStreak(newStreak);
        }
        return { ...t, completed };
      }
      return t;
    });
    saveTasks(newTasks);
  };

  const editTask = (updatedTask) => {
    const newTasks = tasks.map(t => t.id === updatedTask.id ? updatedTask : t);
    saveTasks(newTasks);
  };

  // Subject Actions
  const addSubject = (subject) => {
    const newSubjects = [...subjects, subject];
    saveSubjects(newSubjects);
  };

  const deleteSubject = (subjectId) => {
    const newSubjects = subjects.filter(s => s.id !== subjectId);
    saveSubjects(newSubjects);
    // Also clear associated tasks
    const newTasks = tasks.filter(t => t.subjectId !== subjectId);
    saveTasks(newTasks);
  };

  // Quiz Actions
  const addQuizResult = (result) => {
    const newHistory = [result, ...quizHistory];
    setQuizHistory(newHistory);
    storage.saveQuizHistory(newHistory);
    // Update streak for taking quiz
    const newStreak = storage.incrementStreak();
    setStreak(newStreak);
  };

  return (
    <AppContext.Provider value={{
      tasks,
      subjects,
      quizHistory,
      streak,
      settings,
      darkMode,
      toggleDarkMode,
      updateSettings,
      addTask,
      deleteTask,
      toggleTaskComplete,
      editTask,
      addSubject,
      deleteSubject,
      addQuizResult
    }}>
      <Router>
        <Routes>
          {/* Public Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Student Dashboard panel routes wrapped in Layout */}
          <Route path="/dashboard" element={
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          } />
          
          <Route path="/planner" element={
            <DashboardLayout>
              <StudyPlanner />
            </DashboardLayout>
          } />

          <Route path="/quiz" element={
            <DashboardLayout>
              <QuizPage />
            </DashboardLayout>
          } />

          <Route path="/progress" element={
            <DashboardLayout>
              <ProgressPage />
            </DashboardLayout>
          } />

          {/* Redirect all unmatched routes to Landing Page */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AppContext.Provider>
  );
}
