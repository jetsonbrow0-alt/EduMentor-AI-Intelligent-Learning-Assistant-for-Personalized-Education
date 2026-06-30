import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, Brain, Clock, ShieldCheck, Sparkles, MessageSquare, Award } from 'lucide-react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300 flex flex-col justify-between">
      {/* Navbar Integration */}
      <Navbar />

      <main className="flex-1 pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto w-full space-y-24">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6 max-w-3xl mx-auto py-8"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200/50 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-semibold text-xs tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Hackathon MVP – Agents for Good</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-tight">
            Elevate Your Study Routine with{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              EduMentor AI
            </span>
          </h1>

          <p className="text-base md:text-lg text-gray-600 dark:text-slate-350 max-w-2xl mx-auto leading-relaxed">
            Organize subjects, track your learning streak, attempt customized revision quizzes, and observe visual progress analytics. A clean, local-first dashboard to supercharge student success.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              to="/dashboard"
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-550 hover:to-cyan-450 text-white font-bold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/35 transition-all flex items-center gap-2 group hover:scale-103 active:scale-97"
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <a
              href="#features"
              className="px-6 py-3.5 rounded-2xl border border-gray-200 dark:border-slate-800 hover:bg-gray-100/50 dark:hover:bg-slate-900/55 text-gray-700 dark:text-slate-200 font-semibold transition-all"
            >
              Learn More
            </a>
          </div>
        </motion.section>

        {/* Feature Section */}
        <motion.section 
          id="features"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-12"
        >
          <div className="text-center space-y-3">
            <h2 className="text-2xl md:text-4xl font-display font-extrabold">Core Features</h2>
            <p className="text-sm md:text-base text-gray-500 dark:text-slate-400 max-w-lg mx-auto">
              EduMentor AI brings a highly targeted toolkit for student productivity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div variants={itemVariants} className="glassmorphism rounded-3xl p-6 border border-gray-200/50 dark:border-slate-850 bg-gradient-to-b from-indigo-500/5 to-transparent flex flex-col justify-between h-full">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center mb-5">
                <Brain className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-lg text-gray-800 dark:text-slate-100">Intelligent Planner</h3>
                <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed">
                  Plan exam dates, commit weekly study hour goals, and structure your workload efficiently.
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glassmorphism rounded-3xl p-6 border border-gray-200/50 dark:border-slate-850 bg-gradient-to-b from-cyan-500/5 to-transparent flex flex-col justify-between h-full">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center mb-5">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-lg text-gray-800 dark:text-slate-100">Revision Quizzes</h3>
                <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed">
                  Self-evaluate by choosing topics and difficulties to answer 10 questions with detailed solutions.
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glassmorphism rounded-3xl p-6 border border-gray-200/50 dark:border-slate-850 bg-gradient-to-b from-purple-500/5 to-transparent flex flex-col justify-between h-full">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center mb-5">
                <Clock className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-lg text-gray-800 dark:text-slate-100">Streak Monitor</h3>
                <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed">
                  Stay motivated with gamified streak flame index keeping you consistent on active learning days.
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glassmorphism rounded-3xl p-6 border border-gray-200/50 dark:border-slate-850 bg-gradient-to-b from-emerald-500/5 to-transparent flex flex-col justify-between h-full">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-lg text-gray-800 dark:text-slate-100">Local-First Storage</h3>
                <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed">
                  No signups, databases, or tracking. Data resides fully encrypted on your browser LocalStorage.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* How It Works Section */}
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-12"
        >
          <div className="text-center space-y-3">
            <h2 className="text-2xl md:text-4xl font-display font-extrabold">How It Works</h2>
            <p className="text-sm md:text-base text-gray-500 dark:text-slate-400 max-w-lg mx-auto">
              Follow these three simple steps to start tracking your success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-indigo-200/40 dark:bg-slate-800/40 -z-10" />

            <motion.div variants={itemVariants} className="flex flex-col items-center text-center space-y-4">
              <div className="w-10 h-10 rounded-full bg-indigo-650 text-white font-bold text-sm flex items-center justify-center shadow-lg shadow-indigo-600/20">
                1
              </div>
              <h3 className="font-semibold text-base">Register Subjects</h3>
              <p className="text-xs text-gray-500 dark:text-slate-400 max-w-xs">
                Add study classes, weekly target hours, and exam timelines to generate your custom tracker.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col items-center text-center space-y-4">
              <div className="w-10 h-10 rounded-full bg-indigo-650 text-white font-bold text-sm flex items-center justify-center shadow-lg shadow-indigo-600/20">
                2
              </div>
              <h3 className="font-semibold text-base">Plan Daily Targets</h3>
              <p className="text-xs text-gray-500 dark:text-slate-400 max-w-xs">
                Write tasks, tick them off as you complete studies, and watch your daily hours update in real-time.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col items-center text-center space-y-4">
              <div className="w-10 h-10 rounded-full bg-indigo-650 text-white font-bold text-sm flex items-center justify-center shadow-lg shadow-indigo-600/20">
                3
              </div>
              <h3 className="font-semibold text-base">Analyze Progress</h3>
              <p className="text-xs text-gray-500 dark:text-slate-400 max-w-xs">
                Take MCQs to verify topic retention, review incorrect answers, and track weekly progress curves.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Testimonials */}
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-12"
        >
          <div className="text-center space-y-3">
            <h2 className="text-2xl md:text-4xl font-display font-extrabold">Student Testimonials</h2>
            <p className="text-sm md:text-base text-gray-500 dark:text-slate-400 max-w-lg mx-auto">
              Here is how students use EduMentor AI to study smarter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={itemVariants} className="glassmorphism rounded-2xl p-6 border border-gray-200/50 dark:border-slate-800/40 relative">
              <MessageSquare className="absolute right-6 top-6 w-8 h-8 text-indigo-500/10 dark:text-indigo-500/5" />
              <p className="text-sm text-gray-650 dark:text-slate-300 italic leading-relaxed">
                "EduMentor AI makes tracking my engineering exam schedules so much easier! The fact that it stores everything locally is a massive plus for my privacy. The progress dashboard charts keep me incredibly motivated."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bold text-xs">
                  JD
                </div>
                <div>
                  <p className="text-sm font-semibold">Jonathan Doe</p>
                  <p className="text-2xs text-gray-500 dark:text-slate-400">Undergrad CS Student</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glassmorphism rounded-2xl p-6 border border-gray-200/50 dark:border-slate-800/40 relative">
              <MessageSquare className="absolute right-6 top-6 w-8 h-8 text-cyan-500/10 dark:text-cyan-500/5" />
              <p className="text-sm text-gray-650 dark:text-slate-300 italic leading-relaxed">
                "The MCQ page is fantastic! I love being able to run quick revision quizzes right before starting a study block. The interface is gorgeous, and the animations are fluid."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center text-white font-bold text-xs">
                  SM
                </div>
                <div>
                  <p className="text-sm font-semibold">Sarah Miller</p>
                  <p className="text-2xs text-gray-500 dark:text-slate-400">High School Senior</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
