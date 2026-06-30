import React from 'react';
import { BookOpen, Calendar, Clock, Trash2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SubjectCard({ subject, tasks = [], onDelete }) {
  const subjectTasks = tasks.filter(t => t.subjectId === subject.id);
  const completedTasksCount = subjectTasks.filter(t => t.completed).length;
  const totalTasksCount = subjectTasks.length;
  
  // Calculate progress percent
  const progressPercent = totalTasksCount > 0 
    ? (completedTasksCount / totalTasksCount) * 100 
    : 0;

  // Calculate days until exam
  const calculateDaysLeft = (dateString) => {
    if (!dateString) return null;
    const examDate = new Date(dateString);
    const today = new Date();
    today.setHours(0,0,0,0);
    const diffTime = examDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = calculateDaysLeft(subject.examDate);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className="glassmorphism rounded-2xl overflow-hidden border border-gray-200/50 dark:border-slate-800/50 hover:shadow-md transition-all duration-300"
    >
      {/* Accent Header bar */}
      <div className={`h-2 bg-gradient-to-r ${subject.color || 'from-indigo-500 to-cyan-500'}`} />

      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-900/30">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold text-base text-gray-800 dark:text-slate-100">
                {subject.name}
              </h3>
              <p className="text-2xs text-gray-500 dark:text-slate-400">
                {subjectTasks.length} tasks registered
              </p>
            </div>
          </div>
          
          <button
            onClick={() => onDelete(subject.id)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
            title="Delete Subject"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Subject Stats */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="flex items-center gap-2 text-gray-600 dark:text-slate-400">
            <Clock className="w-4 h-4 text-cyan-500" />
            <div>
              <p className="text-3xs text-gray-400">Target Time</p>
              <p className="font-semibold">{subject.hoursPlanned} hrs/wk</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-gray-600 dark:text-slate-400">
            <Calendar className="w-4 h-4 text-amber-500" />
            <div>
              <p className="text-3xs text-gray-400">Exam Countdown</p>
              <p className="font-semibold">
                {daysLeft !== null 
                  ? daysLeft > 0 ? `${daysLeft} days` : daysLeft === 0 ? 'Today!' : 'Passed'
                  : 'Not set'
                }
              </p>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-2xs font-semibold text-gray-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" />
              {completedTasksCount}/{totalTasksCount} Completed
            </span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-slate-800 overflow-hidden">
            <div 
              style={{ width: `${progressPercent}%` }} 
              className={`h-full rounded-full bg-gradient-to-r ${subject.color || 'from-indigo-500 to-cyan-500'} transition-all duration-500`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
