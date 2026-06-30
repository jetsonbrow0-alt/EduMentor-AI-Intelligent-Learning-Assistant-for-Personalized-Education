import React, { useState } from 'react';
import { useAppContext } from '../App';
import { 
  Plus, Search, Calendar, BookOpen, Clock, AlertTriangle, 
  Trash2, Edit2, CheckCircle2, ChevronRight, Grid
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SubjectCard from '../components/SubjectCard';
import TaskCard from '../components/TaskCard';

const SUBJECT_COLORS = [
  'from-blue-500 to-indigo-600',
  'from-cyan-400 to-blue-500',
  'from-emerald-400 to-teal-500',
  'from-orange-400 to-amber-500',
  'from-rose-400 to-pink-500',
  'from-purple-400 to-indigo-500',
];

export default function StudyPlanner() {
  const {
    tasks,
    subjects,
    addTask,
    deleteTask,
    toggleTaskComplete,
    editTask,
    addSubject,
    deleteSubject
  } = useAppContext();

  // Modal/Form States
  const [showSubjectForm, setShowSubjectForm] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);

  // New Subject Form Values
  const [newSubName, setNewSubName] = useState('');
  const [newSubHours, setNewSubHours] = useState(4);
  const [newSubExam, setNewSubExam] = useState('');
  const [newSubColor, setNewSubColor] = useState(SUBJECT_COLORS[0]);

  // New Task Form Values
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskSubId, setNewTaskSubId] = useState('');
  const [newTaskDuration, setNewTaskDuration] = useState(1);
  const [newTaskPriority, setNewTaskPriority] = useState('Medium');
  const [newTaskDate, setNewTaskDate] = useState(new Date().toISOString().split('T')[0]);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSubject, setFilterSubject] = useState('All');

  // Timetable Generator Logic
  // Group tasks by day of the week for the current week
  const getWeeklyTimetable = () => {
    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const timetable = daysOfWeek.reduce((acc, day) => {
      acc[day] = [];
      return acc;
    }, {});

    // Helper to get day name from date string
    const getDayName = (dateStr) => {
      if (!dateStr) return null;
      const date = new Date(dateStr);
      // Adjust because getDay() is 0 (Sunday) to 6 (Saturday)
      const dayIndex = date.getDay();
      const adjustedIndex = dayIndex === 0 ? 6 : dayIndex - 1; // Map Sunday to index 6, Mon to 0
      return daysOfWeek[adjustedIndex];
    };

    // Allocate user tasks to their day of the week
    tasks.forEach(task => {
      const dayName = getDayName(task.date);
      if (dayName && timetable[dayName] !== undefined) {
        const sub = subjects.find(s => s.id === task.subjectId);
        timetable[dayName].push({
          id: task.id,
          title: task.title,
          duration: task.duration,
          priority: task.priority,
          subjectName: sub ? sub.name : 'General',
          color: sub ? sub.color : 'from-gray-400 to-gray-500',
          completed: task.completed,
          isSuggested: false
        });
      }
    });

    // Algorithmic Timetable Enhancement (Suggest Study slots for under-scheduled subjects)
    subjects.forEach(sub => {
      const subTasks = tasks.filter(t => t.subjectId === sub.id);
      const totalAllocatedHours = subTasks.reduce((sum, t) => sum + t.duration, 0);
      const deficiency = sub.hoursPlanned - totalAllocatedHours;

      // If scheduled hours are less than target hours, suggest basic revision sessions
      if (deficiency > 0) {
        // Distribute deficiency in 1.5-hour study blocks
        const suggestedSlotsCount = Math.ceil(deficiency / 1.5);
        for (let i = 0; i < suggestedSlotsCount; i++) {
          // Put suggested sessions on days with fewer tasks to balance load
          const dayLoad = daysOfWeek.map(d => ({ day: d, count: timetable[d].length }));
          dayLoad.sort((a, b) => a.count - b.count);
          const leastLoadedDay = dayLoad[0].day;

          timetable[leastLoadedDay].push({
            id: `suggested-${sub.id}-${i}`,
            title: `Revise: Fundamentals of ${sub.name}`,
            duration: 1.5,
            priority: 'Medium',
            subjectName: sub.name,
            color: sub.color,
            completed: false,
            isSuggested: true
          });
        }
      }
    });

    return timetable;
  };

  const timetable = getWeeklyTimetable();

  // Handlers
  const handleAddSubject = (e) => {
    e.preventDefault();
    if (!newSubName.trim()) return;

    addSubject({
      id: Date.now().toString(),
      name: newSubName,
      hoursPlanned: parseFloat(newSubHours) || 4,
      examDate: newSubExam,
      color: newSubColor
    });

    setNewSubName('');
    setNewSubHours(4);
    setNewSubExam('');
    setShowSubjectForm(false);
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || !newTaskSubId) return;

    addTask({
      id: Date.now().toString(),
      title: newTaskTitle,
      subjectId: newTaskSubId,
      duration: parseFloat(newTaskDuration) || 1,
      priority: newTaskPriority,
      date: newTaskDate,
      completed: false
    });

    setNewTaskTitle('');
    setNewTaskDuration(1);
    setNewTaskPriority('Medium');
    setShowTaskForm(false);
  };

  // Filtered task lists for display
  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = filterSubject === 'All' || t.subjectId === filterSubject;
    return matchesSearch && matchesSubject;
  });

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight">Study Planner</h2>
          <p className="text-sm text-gray-500 dark:text-slate-400">
            Define course syllabi, allocate target study hours, and manage your weekly agenda.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <button
            onClick={() => setShowSubjectForm(!showSubjectForm)}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-gray-250 dark:border-slate-800 hover:bg-gray-100 dark:hover:bg-slate-800 transition-all flex items-center gap-1.5 hover:scale-103 active:scale-97 text-gray-700 dark:text-slate-200"
          >
            <BookOpen className="w-4 h-4 text-indigo-500" />
            <span>Add Subject</span>
          </button>
          
          <button
            onClick={() => setShowTaskForm(!showTaskForm)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-sm flex items-center gap-1.5 hover:scale-103 active:scale-97"
            disabled={subjects.length === 0}
            title={subjects.length === 0 ? 'Create a subject first!' : ''}
          >
            <Plus className="w-4 h-4" />
            <span>Add Study Task</span>
          </button>
        </div>
      </div>

      {/* Forms Section */}
      <AnimatePresence>
        {showSubjectForm && (
          <motion.form 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onSubmit={handleAddSubject}
            className="glassmorphism rounded-3xl p-6 border border-gray-200 dark:border-slate-800 space-y-4"
          >
            <h3 className="font-semibold text-base text-gray-800 dark:text-slate-100">Add New Study Course</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="text-2xs font-bold text-gray-500 dark:text-slate-450 uppercase tracking-wide">Subject Name</label>
                <input
                  type="text"
                  value={newSubName}
                  onChange={(e) => setNewSubName(e.target.value)}
                  className="w-full text-sm px-3.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  placeholder="e.g., Biochemistry"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-2xs font-bold text-gray-500 dark:text-slate-450 uppercase tracking-wide">Weekly Goal Hours</label>
                <input
                  type="number"
                  min="1"
                  max="40"
                  value={newSubHours}
                  onChange={(e) => setNewSubHours(e.target.value)}
                  className="w-full text-sm px-3.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-2xs font-bold text-gray-500 dark:text-slate-450 uppercase tracking-wide">Exam Date (Optional)</label>
                <input
                  type="date"
                  value={newSubExam}
                  onChange={(e) => setNewSubExam(e.target.value)}
                  className="w-full text-sm px-3.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div className="space-y-1">
                <label className="text-2xs font-bold text-gray-500 dark:text-slate-450 uppercase tracking-wide">Theme Color</label>
                <div className="flex items-center gap-2 h-10">
                  {SUBJECT_COLORS.map(col => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => setNewSubColor(col)}
                      className={`w-6 h-6 rounded-full bg-gradient-to-tr ${col} border transition-all ${
                        newSubColor === col ? 'ring-2 ring-indigo-500 scale-110 border-white' : 'border-transparent'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 text-xs font-semibold pt-2">
              <button
                type="button"
                onClick={() => setShowSubjectForm(false)}
                className="px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-800 hover:bg-gray-100 dark:hover:bg-slate-850"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-indigo-650 hover:bg-indigo-600 text-white shadow-sm"
              >
                Create Subject
              </button>
            </div>
          </motion.form>
        )}

        {showTaskForm && (
          <motion.form 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onSubmit={handleAddTask}
            className="glassmorphism rounded-3xl p-6 border border-gray-200 dark:border-slate-800 space-y-4"
          >
            <h3 className="font-semibold text-base text-gray-800 dark:text-slate-100">Add Daily Task</h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="md:col-span-2 space-y-1">
                <label className="text-2xs font-bold text-gray-500 dark:text-slate-450 uppercase tracking-wide">Task Title</label>
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full text-sm px-3.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  placeholder="e.g., Complete chemical kinetics notes"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-2xs font-bold text-gray-500 dark:text-slate-450 uppercase tracking-wide">Select Course</label>
                <select
                  value={newTaskSubId}
                  onChange={(e) => setNewTaskSubId(e.target.value)}
                  className="w-full text-sm px-3.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-gray-650 dark:text-slate-300"
                  required
                >
                  <option value="" disabled>Choose subject...</option>
                  {subjects.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-2xs font-bold text-gray-500 dark:text-slate-450 uppercase tracking-wide">Duration (Hours)</label>
                <input
                  type="number"
                  step="0.5"
                  min="0.5"
                  value={newTaskDuration}
                  onChange={(e) => setNewTaskDuration(e.target.value)}
                  className="w-full text-sm px-3.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-2xs font-bold text-gray-500 dark:text-slate-450 uppercase tracking-wide">Task Date</label>
                <input
                  type="date"
                  value={newTaskDate}
                  onChange={(e) => setNewTaskDate(e.target.value)}
                  className="w-full text-sm px-3.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  required
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2">
                <span className="text-2xs font-bold text-gray-500 dark:text-slate-450 uppercase tracking-wide">Priority:</span>
                {['Low', 'Medium', 'High'].map(p => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setNewTaskPriority(p)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${
                      newTaskPriority === p
                        ? p === 'High' 
                          ? 'bg-red-500/10 border-red-500 text-red-500' 
                          : p === 'Medium' 
                            ? 'bg-amber-500/10 border-amber-500 text-amber-500' 
                            : 'bg-emerald-500/10 border-emerald-500 text-emerald-500'
                        : 'border-gray-200 dark:border-slate-800 hover:bg-gray-100 dark:hover:bg-slate-850 text-gray-500'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <div className="flex gap-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setShowTaskForm(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-800 hover:bg-gray-100 dark:hover:bg-slate-850"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-650 hover:bg-indigo-600 text-white shadow-sm"
                >
                  Schedule Task
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Subjects section */}
      <div className="space-y-4">
        <h3 className="font-display font-extrabold text-lg flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-500" />
          <span>Active Subjects</span>
        </h3>
        
        {subjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {subjects.map(s => (
              <SubjectCard
                key={s.id}
                subject={s}
                tasks={tasks}
                onDelete={deleteSubject}
              />
            ))}
          </div>
        ) : (
          <div className="text-center p-8 border border-dashed border-gray-300 dark:border-slate-800 rounded-3xl">
            <BookOpen className="w-10 h-10 text-gray-300 mx-auto mb-2" />
            <p className="text-sm font-semibold text-gray-500 dark:text-slate-400">No subjects added yet</p>
            <p className="text-xs text-gray-400 mt-1">Add your school or self-study subjects to unlock schedules.</p>
          </div>
        )}
      </div>

      {/* Dynamic JS Timetable */}
      <div className="glassmorphism rounded-3xl p-6 border border-gray-200/50 dark:border-slate-800/50 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-extrabold text-lg flex items-center gap-2">
            <Grid className="w-5 h-5 text-indigo-500" />
            <span>Timetable Grid (This Week)</span>
          </h3>
          <span className="text-2xs font-bold uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 rounded-full">
            Generated Automatically
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-7 gap-3 overflow-x-auto min-w-[650px] md:min-w-0">
          {Object.entries(timetable).map(([day, dayTasks]) => (
            <div 
              key={day} 
              className="flex flex-col border border-gray-200/40 dark:border-slate-800/40 rounded-2xl bg-white/40 dark:bg-slate-900/40 p-3 min-h-[220px]"
            >
              <h4 className="text-xs font-bold text-gray-700 dark:text-slate-200 border-b border-gray-200/40 dark:border-slate-800/40 pb-2 mb-2 text-center uppercase tracking-wider">
                {day.slice(0, 3)}
              </h4>
              
              <div className="space-y-2 flex-1 flex flex-col justify-start">
                {dayTasks.length > 0 ? (
                  dayTasks.map(dt => (
                    <div 
                      key={dt.id}
                      className={`p-2 rounded-xl border text-3xs font-medium space-y-1 relative shadow-inner ${
                        dt.completed
                          ? 'bg-gray-100/50 dark:bg-slate-800/30 border-gray-200/40 dark:border-slate-800/30 text-gray-400'
                          : dt.isSuggested
                            ? 'bg-gradient-to-r from-amber-500/5 to-cyan-500/5 border-indigo-500/10 text-gray-650 dark:text-slate-350 italic'
                            : `bg-gradient-to-r ${dt.color} text-white border-transparent`
                      }`}
                    >
                      <div className="flex justify-between items-start gap-1">
                        <span className="font-semibold truncate max-w-[80px]">
                          {dt.subjectName}
                        </span>
                        <span className="font-bold shrink-0">{dt.duration}h</span>
                      </div>
                      <p className="line-clamp-2 leading-relaxed text-4xs leading-tight">
                        {dt.title}
                      </p>
                      {dt.isSuggested && (
                        <span className="absolute bottom-1 right-1 text-[8px] scale-90 font-bold bg-amber-500/20 text-amber-600 dark:text-amber-450 px-1 rounded-sm">
                          Suggested
                        </span>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="flex-1 flex items-center justify-center text-center">
                    <p className="text-[10px] text-gray-400 italic font-medium">Free day</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Task List & Search Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Task Control Filters */}
        <div className="glassmorphism rounded-3xl p-6 border border-gray-200/50 dark:border-slate-800/50 space-y-4 self-start">
          <h3 className="font-semibold text-base text-gray-800 dark:text-slate-100">Filter Tasks</h3>
          
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-2xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wide">Search Query</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-sm pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  placeholder="Search tasks..."
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-2xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wide">Filter Course</label>
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className="w-full text-sm px-3.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-gray-650 dark:text-slate-350"
              >
                <option value="All">All Subjects</option>
                {subjects.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Task checklist Cards list */}
        <div className="lg:col-span-2 glassmorphism rounded-3xl p-6 border border-gray-200/50 dark:border-slate-800/50 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-extrabold text-lg">Task Agenda ({filteredTasks.length})</h3>
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            <AnimatePresence mode="popLayout">
              {filteredTasks.length > 0 ? (
                filteredTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    subject={subjects.find(s => s.id === task.subjectId)}
                    onToggle={toggleTaskComplete}
                    onDelete={deleteTask}
                    onEdit={editTask}
                  />
                ))
              ) : (
                <div className="text-center py-12 text-gray-500 dark:text-slate-400">
                  <p className="font-semibold text-sm">No tasks match the filter conditions</p>
                  <p className="text-xs text-gray-400 mt-1">Try resetting the search terms or create new study tasks above.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
