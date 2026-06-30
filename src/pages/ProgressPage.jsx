import React from 'react';
import { useAppContext } from '../App';
import { StudyHoursChart, QuizScoresChart } from '../components/ChartComponent';
import { 
  Award, Clock, Calendar, CheckCircle2, Flame, Sparkles, 
  TrendingUp, Compass, Trophy, Star, BookOpen
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProgressPage() {
  const { 
    tasks, 
    quizHistory, 
    streak, 
    subjects, 
    darkMode 
  } = useAppContext();

  // 1. Calculate general stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed);
  const completedTasksCount = completedTasks.length;
  
  const totalHours = completedTasks.reduce((sum, t) => sum + t.duration, 0);
  
  // Calculate average quiz score
  const averageQuizScore = quizHistory.length > 0
    ? Math.round(quizHistory.reduce((sum, q) => sum + q.score, 0) / quizHistory.length)
    : 0;

  // 2. Prepare weekly study hours data (split by day of week)
  // Find task completion durations for this week
  const getWeeklyHoursData = () => {
    const weeklyHours = [0, 0, 0, 0, 0, 0, 0]; // Mon to Sun
    const today = new Date();
    
    // Get start of current week (Monday)
    const currentDay = today.getDay();
    const distanceToMonday = currentDay === 0 ? 6 : currentDay - 1; // Mon is index 0
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - distanceToMonday);
    startOfWeek.setHours(0,0,0,0);

    completedTasks.forEach(task => {
      if (!task.date) return;
      const taskDate = new Date(task.date);
      taskDate.setHours(0,0,0,0);

      const diffTime = taskDate - startOfWeek;
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays >= 0 && diffDays < 7) {
        weeklyHours[diffDays] += task.duration;
      }
    });

    return weeklyHours;
  };

  const weeklyHours = getWeeklyHoursData();

  // 3. Define Achievements/Badges
  const badges = [
    {
      id: 'b1',
      title: 'First Step',
      description: 'Complete your first study task in the planner.',
      unlocked: completedTasksCount >= 1,
      icon: Compass,
      color: 'text-blue-500 bg-blue-500/10 border-blue-500/20'
    },
    {
      id: 'b2',
      title: 'Consistency King',
      description: 'Maintain a learning streak of 3 or more days.',
      unlocked: streak.count >= 3,
      icon: Flame,
      color: 'text-amber-500 bg-amber-500/10 border-amber-500/20'
    },
    {
      id: 'b3',
      title: 'Study Champion',
      description: 'Log a total of 10 or more study hours.',
      unlocked: totalHours >= 10,
      icon: Clock,
      color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20'
    },
    {
      id: 'b4',
      title: 'Quiz Master',
      description: 'Achieve a score of 90% or higher on any quiz.',
      unlocked: quizHistory.some(q => q.score >= 90),
      icon: Trophy,
      color: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20'
    },
    {
      id: 'b5',
      title: 'Syllabus Explorer',
      description: 'Register 3 or more active subjects.',
      unlocked: subjects.length >= 3,
      icon: BookOpen,
      color: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20'
    },
    {
      id: 'b6',
      title: 'Perfect Record',
      description: 'Score 100% on any practice quiz.',
      unlocked: quizHistory.some(q => q.score === 100),
      icon: Star,
      color: 'text-rose-500 bg-rose-500/10 border-rose-500/20'
    }
  ];

  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h2 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight">Progress & Analytics</h2>
        <p className="text-sm text-gray-500 dark:text-slate-400">
          Visualize your weekly effort, monitor retention curves, and review your unlockable achievements.
        </p>
      </div>

      {/* Stats Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
        <div className="glassmorphism rounded-2xl p-4 border border-indigo-500/10 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-400">Total Hours Logged</p>
            <p className="font-display font-extrabold text-base md:text-lg">{totalHours} hrs</p>
          </div>
        </div>

        <div className="glassmorphism rounded-2xl p-4 border border-cyan-500/10 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-400">Tasks Completed</p>
            <p className="font-display font-extrabold text-base md:text-lg">{completedTasksCount} items</p>
          </div>
        </div>

        <div className="glassmorphism rounded-2xl p-4 border border-amber-500/10 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-400">Average Quiz Score</p>
            <p className="font-display font-extrabold text-base md:text-lg">{averageQuizScore}%</p>
          </div>
        </div>

        <div className="glassmorphism rounded-2xl p-4 border border-purple-500/10 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-400">Badges Unlocked</p>
            <p className="font-display font-extrabold text-base md:text-lg">{unlockedCount} / {badges.length}</p>
          </div>
        </div>
      </div>

      {/* Analytical Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Study Hours */}
        <div className="glassmorphism rounded-3xl p-5 md:p-6 border border-gray-200/50 dark:border-slate-800/50 space-y-4">
          <div>
            <h3 className="font-display font-extrabold text-base flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-500" />
              <span>Weekly Effort Curve</span>
            </h3>
            <p className="text-2xs text-gray-500 dark:text-slate-400">
              Study hours logged on completed tasks during the current week.
            </p>
          </div>
          <div className="p-2.5 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-gray-200/20 dark:border-slate-800/20">
            <StudyHoursChart dataValues={weeklyHours} darkMode={darkMode} />
          </div>
        </div>

        {/* Quiz Scores */}
        <div className="glassmorphism rounded-3xl p-5 md:p-6 border border-gray-200/50 dark:border-slate-800/50 space-y-4">
          <div>
            <h3 className="font-display font-extrabold text-base flex items-center gap-2">
              <Award className="w-4 h-4 text-cyan-500" />
              <span>Retention Score Progress</span>
            </h3>
            <p className="text-2xs text-gray-500 dark:text-slate-400">
              Score percentages for the last 10 practice quiz sessions.
            </p>
          </div>
          <div className="p-2.5 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-gray-200/20 dark:border-slate-800/20">
            <QuizScoresChart scoreHistory={quizHistory} darkMode={darkMode} />
          </div>
        </div>
      </div>

      {/* Gamification Achievements Section */}
      <div className="glassmorphism rounded-3xl p-6 border border-gray-200/50 dark:border-slate-800/50 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-500" />
          <h3 className="font-display font-extrabold text-lg">Achievement Badges</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map(b => {
            const BadgeIcon = b.icon;
            return (
              <motion.div
                key={b.id}
                whileHover={{ scale: 1.01 }}
                className={`p-4 rounded-2xl border flex items-start gap-4 transition-all duration-300 ${
                  b.unlocked
                    ? `${b.color} bg-white/5`
                    : 'bg-gray-150/10 border-gray-250/20 opacity-50 dark:bg-slate-900/10 dark:border-slate-800/30'
                }`}
              >
                <div className={`p-3 rounded-xl shrink-0 ${
                  b.unlocked 
                    ? 'bg-white/80 dark:bg-slate-950/80 shadow-sm' 
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-400'
                }`}>
                  <BadgeIcon className="w-5 h-5" />
                </div>
                
                <div className="space-y-1 text-left">
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-sm font-bold text-gray-800 dark:text-slate-100">
                      {b.title}
                    </h4>
                    {b.unlocked && (
                      <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-450 tracking-wider">
                        Earned
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-slate-400 leading-snug">
                    {b.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
