import React, { useState } from 'react';
import { Clock, Calendar, Check, Trash2, Edit2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TaskCard({ task, subject, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDuration, setEditDuration] = useState(task.duration);
  const [editPriority, setEditPriority] = useState(task.priority);

  const priorityColors = {
    High: 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400 border-red-200/50 dark:border-red-500/25',
    Medium: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400 border-amber-200/50 dark:border-amber-500/25',
    Low: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-500/25',
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!editTitle.trim()) return;
    onEdit({
      ...task,
      title: editTitle,
      duration: parseFloat(editDuration) || 1,
      priority: editPriority,
    });
    setIsEditing(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`glassmorphism rounded-2xl p-4 border transition-all duration-300 ${
        task.completed 
          ? 'border-gray-200 bg-gray-50/30 dark:border-slate-800/30 dark:bg-slate-900/10 opacity-70' 
          : 'border-gray-200/60 dark:border-slate-800/60 hover:shadow-sm'
      }`}
    >
      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-3">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 font-medium"
            placeholder="Task title"
            required
            autoFocus
          />
          <div className="flex flex-wrap gap-2 items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-1 font-medium text-gray-500">
                <Clock className="w-3.5 h-3.5" />
                <input
                  type="number"
                  step="0.5"
                  min="0.5"
                  value={editDuration}
                  onChange={(e) => setEditDuration(e.target.value)}
                  className="w-14 px-1.5 py-1 rounded-lg bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 text-center"
                />
                hrs
              </label>
              
              <select
                value={editPriority}
                onChange={(e) => setEditPriority(e.target.value)}
                className="px-2 py-1 rounded-lg bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 font-medium text-gray-600 dark:text-slate-350"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-indigo-650 hover:bg-indigo-600 text-white shadow-sm font-semibold transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            {/* Custom Checkbox */}
            <button
              onClick={() => onToggle(task.id)}
              className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all mt-0.5 ${
                task.completed
                  ? 'bg-indigo-600 border-indigo-600 text-white dark:bg-indigo-500 dark:border-indigo-400'
                  : 'border-gray-300 dark:border-slate-700 hover:border-indigo-500'
              }`}
              title={task.completed ? 'Mark incomplete' : 'Mark completed'}
            >
              {task.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </button>

            <div className="flex-1 min-w-0">
              <p className={`text-sm font-semibold leading-snug break-words ${task.completed ? 'line-through text-gray-400 dark:text-slate-500' : 'text-gray-700 dark:text-slate-200'}`}>
                {task.title}
              </p>
              
              <div className="flex flex-wrap items-center gap-2.5 mt-2.5 text-2xs font-medium text-gray-500 dark:text-slate-400">
                {subject && (
                  <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 font-bold">
                    {subject.name}
                  </span>
                )}
                
                <span className={`px-2 py-0.5 rounded-md border ${priorityColors[task.priority]}`}>
                  {task.priority}
                </span>

                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gray-450" />
                  {task.duration} hr{task.duration !== 1 ? 's' : ''}
                </span>

                {task.date && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-gray-455" />
                    {task.date}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1 opacity-40 hover:opacity-100 transition-opacity">
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
              title="Edit Task"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
              title="Delete Task"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
