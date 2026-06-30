import React from 'react';
import { motion } from 'framer-motion';

export default function ProgressCard({ title, value, unit = '', icon: Icon, colorClass = 'indigo', progressValue, subtext }) {
  const colorMap = {
    indigo: 'from-indigo-500/10 to-indigo-500/5 text-indigo-600 dark:text-indigo-400 border-indigo-500/20 bg-indigo-500',
    cyan: 'from-cyan-500/10 to-cyan-500/5 text-cyan-600 dark:text-cyan-400 border-cyan-500/20 bg-cyan-500',
    emerald: 'from-emerald-500/10 to-emerald-500/5 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 bg-emerald-500',
    amber: 'from-amber-500/10 to-amber-500/5 text-amber-600 dark:text-amber-400 border-amber-500/20 bg-amber-500',
  };

  const currentTheme = colorMap[colorClass] || colorMap.indigo;
  const [bgGradient, , borderCol, barCol] = currentTheme.split(' ');

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className={`glassmorphism rounded-2xl p-5 border ${borderCol} flex flex-col justify-between h-full bg-gradient-to-br ${bgGradient} shadow-sm`}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400">
            {title}
          </p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl md:text-3xl font-display font-extrabold tracking-tight">
              {value}
            </span>
            {unit && (
              <span className="text-xs font-medium text-gray-500 dark:text-slate-400">
                {unit}
              </span>
            )}
          </div>
        </div>
        <div className={`p-3 rounded-xl bg-white/80 dark:bg-slate-800/80 shadow-sm border border-gray-100/50 dark:border-slate-700/50 ${currentTheme.split(' ')[2]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {(progressValue !== undefined || subtext) && (
        <div className="mt-4 pt-3 border-t border-gray-200/50 dark:border-slate-800/50 space-y-2">
          {progressValue !== undefined && (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-2xs font-semibold text-gray-500 dark:text-slate-400">
                <span>Progress</span>
                <span>{Math.round(progressValue)}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-gray-200 dark:bg-slate-800 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, Math.max(0, progressValue))}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className={`h-full rounded-full ${barCol}`}
                />
              </div>
            </div>
          )}
          {subtext && (
            <p className="text-2xs text-gray-500 dark:text-slate-400 font-medium italic truncate">
              {subtext}
            </p>
          )}
        </div>
      )}
    </motion.div>
  );
}
