import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Calendar, FileQuestion, BarChart3, ChevronLeft, ChevronRight } from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/planner', label: 'Study Planner', icon: Calendar },
  { path: '/quiz', label: 'Practice Quiz', icon: FileQuestion },
  { path: '/progress', label: 'Progress & Stats', icon: BarChart3 },
];

export default function Sidebar({ isOpen }) {
  return (
    <aside 
      className={`fixed top-16 bottom-0 left-0 z-40 bg-white/70 dark:bg-slate-900/70 border-r border-gray-200/50 dark:border-slate-800/50 backdrop-blur-md transition-all duration-300 ${
        isOpen ? 'w-64 translate-x-0' : 'w-20 translate-x-0 md:w-20 -translate-x-full md:translate-x-0'
      }`}
    >
      <div className="h-full py-6 px-3 flex flex-col justify-between">
        <ul className="space-y-2 font-medium">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center p-3 rounded-xl transition-all duration-200 group ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 dark:from-indigo-500/20 dark:to-cyan-500/20 text-indigo-600 dark:text-indigo-400 font-semibold border-l-4 border-indigo-600 dark:border-indigo-400 pl-2'
                        : 'text-gray-600 dark:text-slate-400 hover:bg-gray-100/50 dark:hover:bg-slate-800/50 hover:text-gray-900 dark:hover:text-white border-l-4 border-transparent'
                    }`
                  }
                >
                  <Icon className="w-5 h-5 transition duration-75 group-hover:scale-110" />
                  <span className={`ml-3 transition-opacity duration-300 whitespace-nowrap ${!isOpen && 'md:opacity-0 md:w-0 overflow-hidden'}`}>
                    {item.label}
                  </span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* Motivation note inside Sidebar */}
        {isOpen && (
          <div className="hidden md:block p-4 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-cyan-500/5 dark:from-indigo-500/10 dark:to-cyan-500/10 border border-indigo-500/10 dark:border-indigo-500/20">
            <h4 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-1">
              Hackathon Entry
            </h4>
            <p className="text-2xs text-gray-500 dark:text-slate-400 leading-relaxed">
              EduMentor AI is built as an agentic assistant for the <strong>Agents for Good</strong> hackathon challenge.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
