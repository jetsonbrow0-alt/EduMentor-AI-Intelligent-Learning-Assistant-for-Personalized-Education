import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../App';
import { quotes } from '../data/quotes';
import { 
  Flame, Award, Calendar, BarChart3, Clock, CheckCircle2, 
  Sparkles, CheckSquare, Plus, ArrowRight, User, Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressCard from '../components/ProgressCard';

export default function Dashboard() {
  const navigate = useNavigate();
  const { 
    tasks, 
    streak, 
    settings, 
    toggleTaskComplete, 
    deleteTask,
    updateSettings 
  } = useAppContext();

  const [quote, setQuote] = useState({ text: '', author: '' });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState('');
  const [dailyGoalHours, setDailyGoalHours] = useState(4);

  // Set up values for editing form
  useEffect(() => {
    if (settings) {
      setProfileName(settings.studentName || 'Alex Mercer');
      setDailyGoalHours(settings.dailyGoalHours || 4);
    }
  }, [settings]);

  // Choose a random quote on component mount
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  }, []);

  // Filter tasks for today
  const todayStr = new Date().toISOString().split('T')[0];
  const todaysTasks = tasks.filter(t => t.date === todayStr);
  const completedTasksToday = todaysTasks.filter(t => t.completed);
  
  // Upcoming pending tasks
  const pendingTasks = tasks.filter(t => !t.completed).slice(0, 3);

  // Calculate statistics
  const totalCompletedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const overallTaskProgress = totalTasks > 0 ? (totalCompletedTasks / totalTasks) * 100 : 0;

  // Study hours today
  const studyHoursToday = completedTasksToday.reduce((sum, t) => sum + t.duration, 0);
  const goalProgress = (studyHoursToday / (settings.dailyGoalHours || 4)) * 100;

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateSettings({
      studentName: profileName,
      dailyGoalHours: parseFloat(dailyGoalHours) || 4,
    });
    setIsEditingProfile(false);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-cyan-500/10 dark:from-indigo-500/15 dark:via-purple-500/10 dark:to-cyan-500/15 border border-indigo-500/10 dark:border-indigo-500/20 shadow-sm relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-semibold text-2xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>EduMentor Assistant</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight">
            Welcome back, <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-300 bg-clip-text text-transparent">{settings.studentName || 'Alex Mercer'}</span>!
          </h2>
          <p className="text-xs md:text-sm text-gray-500 dark:text-slate-400">
            Let's crush your learning objectives today. You have <strong className="text-gray-700 dark:text-slate-200">{tasks.filter(t => !t.completed).length} pending tasks</strong> left.
          </p>
        </div>

        {/* Action Button to edit name */}
        <button
          onClick={() => setIsEditingProfile(!isEditingProfile)}
          className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/80 dark:bg-slate-900/80 border border-gray-200 dark:border-slate-800 hover:bg-gray-100/50 dark:hover:bg-slate-800/50 transition-all flex items-center gap-1.5 self-start md:self-center relative z-10 hover:scale-103 active:scale-97 text-gray-600 dark:text-slate-350"
        >
          <User className="w-3.5 h-3.5" />
          <span>Edit Profile</span>
        </button>
      </div>

      {/* Profile Editor Card */}
      <AnimatePresence>
        {isEditingProfile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleProfileSave} className="glassmorphism rounded-3xl p-5 border border-gray-200/50 dark:border-slate-800/50 space-y-4">
              <h3 className="font-semibold text-sm">Update Student Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-2xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wide">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full text-sm px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-2xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wide">
                    Daily Study Target (Hours)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    max="24"
                    value={dailyGoalHours}
                    onChange={(e) => setDailyGoalHours(e.target.value)}
                    className="w-full text-sm px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="px-3.5 py-2 rounded-xl border border-gray-200 dark:border-slate-800 hover:bg-gray-100 dark:hover:bg-slate-850"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-650 text-white hover:bg-indigo-600 shadow-sm"
                >
                  Apply Changes
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Highlight Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ProgressCard 
          title="Daily Study Hours" 
          value={studyHoursToday} 
          unit="hrs" 
          icon={Clock} 
          colorClass="indigo"
          progressValue={goalProgress}
          subtext={`Target: ${settings.dailyGoalHours || 4} hrs/day`}
        />
        
        <ProgressCard 
          title="Learning Streak" 
          value={streak.count || 0} 
          unit="days" 
          icon={Flame} 
          colorClass="amber"
          subtext={streak.count > 0 ? "You're doing fantastic! Keep going." : "Log study tasks to start a streak!"}
        />

        <ProgressCard 
          title="Tasks Finished" 
          value={totalCompletedTasks} 
          unit={`/ ${totalTasks}`} 
          icon={CheckCircle2} 
          colorClass="emerald"
          progressValue={overallTaskProgress}
          subtext="Total completed syllabus items"
        />

        {/* Motivational Quote Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className="glassmorphism rounded-2xl p-5 border border-purple-500/20 flex flex-col justify-between bg-gradient-to-br from-purple-500/10 to-transparent shadow-sm min-h-[160px]"
        >
          <div>
            <p className="text-3xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-1">
              Daily Inspiration
            </p>
            <p className="text-xs md:text-sm text-gray-600 dark:text-slate-300 font-medium italic leading-relaxed">
              "{quote.text || 'Loading motivational quote...'}"
            </p>
          </div>
          {quote.author && (
            <p className="text-2xs font-bold text-gray-500 dark:text-slate-400 text-right mt-2">
              — {quote.author}
            </p>
          )}
        </motion.div>
      </div>

      {/* Main Grid: Pending Tasks vs Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Tasks Section */}
        <div className="lg:col-span-2 glassmorphism rounded-3xl p-6 border border-gray-200/50 dark:border-slate-800/50 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-extrabold text-lg flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-indigo-500" />
              <span>Upcoming Tasks</span>
            </h3>
            <Link 
              to="/planner" 
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline"
            >
              <span>View Study Planner</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {pendingTasks.length > 0 ? (
              pendingTasks.map(task => (
                <div 
                  key={task.id}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-gray-100/50 dark:border-slate-800/40"
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleTaskComplete(task.id)}
                      className="w-5 h-5 rounded-md border border-gray-300 dark:border-slate-700 flex items-center justify-center hover:border-indigo-500"
                    >
                      <Check className="w-3.5 h-3.5 text-transparent" />
                    </button>
                    <div>
                      <p className="text-sm font-semibold">{task.title}</p>
                      <p className="text-3xs text-gray-400 font-semibold uppercase mt-0.5 tracking-wider">
                        Duration: {task.duration} hr{task.duration !== 1 ? 's' : ''} • Priority: {task.priority}
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-8 space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-500/40 mx-auto" />
                <p className="text-sm text-gray-500 dark:text-slate-400 font-semibold">No pending tasks remaining!</p>
                <p className="text-xs text-gray-400">Head to the planner to schedule your studies.</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="glassmorphism rounded-3xl p-6 border border-gray-200/50 dark:border-slate-800/50 space-y-4">
          <h3 className="font-display font-extrabold text-lg flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-500" />
            <span>Quick Actions</span>
          </h3>
          
          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate('/planner')}
              className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-indigo-500/5 hover:from-indigo-500/15 hover:to-indigo-500/10 border border-indigo-500/10 hover:border-indigo-500/25 transition-all text-left group hover:scale-102 active:scale-98"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 flex items-center justify-center text-indigo-500 shadow-sm">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-slate-100">Study Planner</p>
                  <p className="text-3xs text-gray-500 dark:text-slate-400 font-medium">Add courses & schedule hours</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-indigo-500 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => navigate('/quiz')}
              className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-cyan-500/5 hover:from-cyan-500/15 hover:to-cyan-500/10 border border-cyan-500/10 hover:border-cyan-500/25 transition-all text-left group hover:scale-102 active:scale-98"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 flex items-center justify-center text-cyan-500 shadow-sm">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-slate-100">Practice Quiz</p>
                  <p className="text-3xs text-gray-500 dark:text-slate-400 font-medium">10-question retention tests</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-cyan-500 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => navigate('/progress')}
              className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 hover:from-emerald-500/15 hover:to-emerald-500/10 border border-emerald-500/10 hover:border-emerald-500/25 transition-all text-left group hover:scale-102 active:scale-98"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 flex items-center justify-center text-emerald-500 shadow-sm">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-slate-100">Progress Stats</p>
                  <p className="text-3xs text-gray-500 dark:text-slate-400 font-medium">Verify weekly hours & curves</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-500 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple internal icon helpers to keep dependencies localized and clean
function Check(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function Trash2(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );
}
