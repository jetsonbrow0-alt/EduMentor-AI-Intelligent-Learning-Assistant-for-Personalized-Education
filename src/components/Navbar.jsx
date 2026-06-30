import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../App';
import { Sun, Moon, Flame, Menu, GraduationCap, Settings } from 'lucide-react';

export default function Navbar({ toggleSidebar }) {
  const { darkMode, toggleDarkMode, streak, settings } = useAppContext();
  const location = useLocation();

  // Hide hamburger if we are on the landing page
  const isLanding = location.pathname === '/';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 glassmorphism shadow-glass-light dark:shadow-glass-dark border-b border-gray-200/50 dark:border-slate-800/50 px-4 md:px-6 flex items-center justify-between transition-colors duration-300">
      <div className="flex items-center gap-3">
        {!isLanding && (
          <button 
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100/50 dark:hover:bg-slate-800/50 transition-colors md:hidden text-gray-600 dark:text-slate-300"
            aria-label="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-lg md:text-xl bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-300 bg-clip-text text-transparent">
            EduMentor AI
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Streak indicator */}
        {!isLanding && streak.count > 0 && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-500/10 border border-orange-200/50 dark:border-orange-500/25 text-orange-600 dark:text-orange-400 font-medium text-sm animate-float">
            <Flame className="w-4 h-4 fill-current" />
            <span>{streak.count} Day Streak</span>
          </div>
        )}

        {/* Theme Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2.5 rounded-xl hover:bg-gray-100/50 dark:hover:bg-slate-800/50 transition-all text-gray-600 dark:text-slate-300 hover:scale-105 active:scale-95"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Student Profile */}
        {!isLanding && (
          <div className="flex items-center gap-2.5 pl-2 border-l border-gray-200 dark:border-slate-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bold text-xs shadow-inner">
              {settings.studentName ? settings.studentName.split(' ').map(n => n[0]).join('') : 'U'}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-xs text-gray-500 dark:text-slate-400 font-medium">Student</p>
              <p className="text-sm font-semibold text-gray-700 dark:text-slate-200 truncate max-w-[120px]">
                {settings.studentName || 'Alex Mercer'}
              </p>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
