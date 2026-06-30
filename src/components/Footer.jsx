import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer({ isDashboard = false, sidebarOpen = true }) {
  return (
    <footer 
      className={`border-t border-gray-200/50 dark:border-slate-800/50 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md py-6 px-4 transition-all duration-300 text-center ${
        isDashboard 
          ? sidebarOpen ? 'md:pl-64' : 'md:pl-20'
          : ''
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs md:text-sm text-gray-500 dark:text-slate-400">
        <div>
          <p>© {new Date().getFullYear()} <strong>EduMentor AI</strong>. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-1">
          <span>Made with</span>
          <Heart className="w-4 h-4 text-rose-500 fill-current animate-pulse" />
          <span>for <strong>Agents for Good</strong> Hackathon</span>
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:underline hover:text-indigo-500 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:underline hover:text-indigo-500 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
