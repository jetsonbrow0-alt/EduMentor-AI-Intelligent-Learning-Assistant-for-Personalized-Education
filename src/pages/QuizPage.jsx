import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../App';
import { quizData } from '../data/quizData';
import { 
  Award, Clock, CheckCircle2, XCircle, ArrowRight, RefreshCw, 
  BookOpen, HelpCircle, ChevronDown, Check, ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SECONDS_PER_QUESTION = 30;

export default function QuizPage() {
  const { addQuizResult } = useAppContext();
  
  // Quiz Status: 'SETUP' | 'QUIZZING' | 'SUMMARY'
  const [quizState, setQuizState] = useState('SETUP');
  
  // Setup selections
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Easy');

  // Active Quiz State
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [answers, setAnswers] = useState([]); // Array of selected option indices
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION);

  // Timer Ref
  const timerRef = useRef(null);

  // Load questions when starting quiz
  const handleStartQuiz = () => {
    const list = quizData[selectedSubject]?.[selectedDifficulty] || [];
    // Shuffle questions or take first 10
    const loadedQuestions = list.slice(0, 10);
    
    if (loadedQuestions.length === 0) {
      alert("No questions found for this combination.");
      return;
    }
    
    setQuestions(loadedQuestions);
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setAnswers([]);
    setTimeLeft(SECONDS_PER_QUESTION);
    setQuizState('QUIZZING');
  };

  // Timer effect
  useEffect(() => {
    if (quizState !== 'QUIZZING') return;

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleNextQuestion(true); // Time's up! Go to next question
          return SECONDS_PER_QUESTION;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [quizState, currentQuestionIndex]);

  const handleOptionSelect = (index) => {
    setSelectedOptionIndex(index);
  };

  const handleNextQuestion = (isTimeUp = false) => {
    // Record current answer
    const currentAnswer = isTimeUp ? null : selectedOptionIndex;
    const updatedAnswers = [...answers, currentAnswer];
    setAnswers(updatedAnswers);

    clearInterval(timerRef.current);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOptionIndex(null);
      setTimeLeft(SECONDS_PER_QUESTION);
    } else {
      // Quiz complete! Calculate scores
      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (updatedAnswers[idx] === q.correctIndex) {
          correctCount++;
        }
      });
      
      const finalScore = Math.round((correctCount / questions.length) * 100);

      // Add to global state history
      addQuizResult({
        id: Date.now().toString(),
        subject: selectedSubject,
        difficulty: selectedDifficulty,
        score: finalScore,
        totalQuestions: questions.length,
        correctAnswers: correctCount,
        date: new Date().toISOString().split('T')[0]
      });

      setQuizState('SUMMARY');
    }
  };

  // Reset quiz state
  const handleResetQuiz = () => {
    setQuizState('SETUP');
  };

  // Get current active question details
  const activeQuestion = questions[currentQuestionIndex];

  // Calculate results statistics
  const totalCorrect = answers.reduce((count, ans, idx) => {
    return ans === questions[idx]?.correctIndex ? count + 1 : count;
  }, 0);
  const totalIncorrect = questions.length - totalCorrect;
  const scorePercent = Math.round((totalCorrect / questions.length) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Quiz setup view */}
      {quizState === 'SETUP' && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glassmorphism rounded-3xl p-6 md:p-8 border border-gray-200/50 dark:border-slate-800/50 space-y-6 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 dark:text-indigo-400 flex items-center justify-center mx-auto shadow-sm border border-indigo-100 dark:border-indigo-900/35 animate-float">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight">Practice Quiz Challenge</h2>
            <p className="text-sm text-gray-505 dark:text-slate-400 max-w-md mx-auto">
              Test your topic retention under pressure. Choose a subject and difficulty below to attempt 10 revision questions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-md mx-auto pt-4">
            <div className="space-y-2">
              <label className="text-2xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wide flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                <span>Select Subject</span>
              </label>
              <div className="relative">
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-gray-700 dark:text-slate-300 appearance-none font-medium"
                >
                  <option value="Mathematics">Mathematics</option>
                  <option value="Science & Physics">Science & Physics</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="World History">World History</option>
                </select>
                <ChevronDown className="absolute right-3.5 top-3.5 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-2xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wide flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-indigo-500" />
                <span>Difficulty Level</span>
              </label>
              <div className="relative">
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-gray-700 dark:text-slate-300 appearance-none font-medium"
                >
                  <option value="Easy">Easy (Conceptual)</option>
                  <option value="Medium">Medium (Application)</option>
                  <option value="Hard">Hard (Expert)</option>
                </select>
                <ChevronDown className="absolute right-3.5 top-3.5 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button
              onClick={handleStartQuiz}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-550 hover:to-cyan-450 text-white font-bold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all flex items-center gap-2 mx-auto hover:scale-103 active:scale-97"
            >
              <span>Begin Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}

      {/* Quizzing Interface */}
      {quizState === 'QUIZZING' && activeQuestion && (
        <div className="space-y-4">
          {/* Progress bar and timer */}
          <div className="glassmorphism rounded-2xl p-4 border border-gray-200/50 dark:border-slate-800/50 flex items-center justify-between gap-4">
            <div className="space-y-1 flex-1">
              <div className="flex justify-between text-2xs font-semibold text-gray-500 dark:text-slate-400">
                <span>Progress: Question {currentQuestionIndex + 1} of {questions.length}</span>
                <span>{Math.round(((currentQuestionIndex) / questions.length) * 100)}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-gray-200 dark:bg-slate-800 overflow-hidden">
                <div 
                  className="h-full bg-indigo-550 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-red-500/5 dark:bg-red-500/10 border border-red-500/10 dark:border-red-500/20 text-red-600 dark:text-red-400 font-bold text-sm shrink-0">
              <Clock className={`w-4 h-4 ${timeLeft <= 5 && 'animate-bounce'}`} />
              <span className="w-6 text-center">{timeLeft}s</span>
            </div>
          </div>

          {/* Active Question Box */}
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glassmorphism rounded-3xl p-6 md:p-8 border border-gray-200/50 dark:border-slate-800/50 space-y-6"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 rounded-full">
                {selectedSubject}
              </span>
              <span className="text-2xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10 px-2.5 py-1 rounded-full">
                {selectedDifficulty}
              </span>
            </div>

            <h3 className="font-display font-extrabold text-lg md:text-xl text-gray-800 dark:text-slate-100 leading-snug">
              {activeQuestion.question}
            </h3>

            {/* Answer Options Grid */}
            <div className="grid grid-cols-1 gap-3">
              {activeQuestion.options.map((option, idx) => {
                const isSelected = selectedOptionIndex === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(idx)}
                    className={`p-4 rounded-2xl border text-left text-sm font-semibold transition-all flex items-center justify-between group ${
                      isSelected
                        ? 'bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 dark:from-indigo-550/20 dark:to-cyan-550/20 border-indigo-500 text-indigo-650 dark:text-indigo-400 pl-5'
                        : 'bg-white/60 dark:bg-slate-900/60 border-gray-200/60 dark:border-slate-800/40 hover:bg-gray-100/50 dark:hover:bg-slate-800/50 text-gray-700 dark:text-slate-350'
                    }`}
                  >
                    <span>{option}</span>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                      isSelected 
                        ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-650 text-white dark:bg-indigo-500' 
                        : 'border-gray-300 dark:border-slate-700 group-hover:border-indigo-500'
                    }`}>
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Nav controls */}
            <div className="flex justify-end pt-4">
              <button
                onClick={() => handleNextQuestion(false)}
                className="px-6 py-3 rounded-xl bg-indigo-650 hover:bg-indigo-600 text-white font-bold shadow-sm transition-all flex items-center gap-1.5 hover:scale-102 active:scale-98"
              >
                <span>
                  {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Score Summary Panel */}
      {quizState === 'SUMMARY' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Main score details card */}
          <div className="glassmorphism rounded-3xl p-6 md:p-8 border border-gray-200/50 dark:border-slate-800/50 text-center space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200/50 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 font-semibold text-xs tracking-wide uppercase">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Practice Complete</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight">Quiz Results</h2>
              <p className="text-xs md:text-sm text-gray-550 dark:text-slate-400">
                You attempted a {selectedDifficulty} quiz on <strong>{selectedSubject}</strong>.
              </p>
            </div>

            {/* Score circle */}
            <div className="w-32 h-32 rounded-full border-4 border-indigo-500/20 flex flex-col items-center justify-center mx-auto shadow-inner relative">
              <span className="text-3xl md:text-4xl font-display font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-300 bg-clip-text text-transparent">
                {scorePercent}%
              </span>
              <span className="text-[10px] text-gray-400 font-bold uppercase mt-1">Score</span>
            </div>

            {/* Stat Row */}
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto text-sm">
              <div className="p-3.5 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 text-center space-y-1">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                <p className="text-2xs text-gray-450 uppercase font-bold tracking-wide">Correct</p>
                <p className="font-display font-extrabold text-base text-emerald-600 dark:text-emerald-400">{totalCorrect}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-red-500/5 border border-red-500/10 text-center space-y-1">
                <XCircle className="w-5 h-5 text-red-500 mx-auto" />
                <p className="text-2xs text-gray-450 uppercase font-bold tracking-wide">Incorrect</p>
                <p className="font-display font-extrabold text-base text-red-600 dark:text-red-450">{totalIncorrect}</p>
              </div>
            </div>

            <p className="text-xs md:text-sm font-medium italic text-gray-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              {scorePercent >= 80 
                ? "Excellent job! You have fully mastered these topics. Keep maintaining this streak." 
                : scorePercent >= 60
                  ? "Good work. With a little more review of the incorrect answers below, you will hit 100%!"
                  : "Don't discourage yourself. Go through the solution steps below and try again."
              }
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={handleStartQuiz}
                className="px-6 py-3 rounded-xl bg-indigo-650 hover:bg-indigo-600 text-white font-bold shadow-sm flex items-center gap-2 hover:scale-102 active:scale-98"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retry Quiz</span>
              </button>
              
              <button
                onClick={handleResetQuiz}
                className="px-6 py-3 rounded-xl border border-gray-250 dark:border-slate-800 hover:bg-gray-100/50 dark:hover:bg-slate-900/55 font-bold text-gray-650 dark:text-slate-300 transition-all"
              >
                <span>Select New Subject</span>
              </button>
            </div>
          </div>

          {/* Solutions & Explanation Panels */}
          <div className="space-y-4">
            <h3 className="font-display font-extrabold text-lg flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-cyan-500" />
              <span>Correction & Explanations</span>
            </h3>

            <div className="space-y-4">
              {questions.map((q, idx) => {
                const userAns = answers[idx];
                const isCorrect = userAns === q.correctIndex;
                
                return (
                  <div 
                    key={idx}
                    className="glassmorphism rounded-2xl p-5 border border-gray-200/50 dark:border-slate-800/50 space-y-3.5 text-left"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-semibold text-sm leading-snug">
                        Question {idx + 1}: {q.question}
                      </h4>
                      <div className="shrink-0 mt-0.5">
                        {isCorrect ? (
                          <span className="flex items-center gap-1 text-2xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 px-2 py-1 rounded-full border border-emerald-500/10">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Correct
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-2xs font-bold text-red-600 dark:text-red-400 bg-red-500/5 px-2 py-1 rounded-full border border-red-500/10">
                            <XCircle className="w-3.5 h-3.5" />
                            Incorrect
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                      {q.options.map((opt, oIdx) => {
                        const isCorrectOption = oIdx === q.correctIndex;
                        const isSelectedByStudent = oIdx === userAns;
                        
                        return (
                          <div
                            key={oIdx}
                            className={`p-2.5 rounded-xl border flex items-center justify-between font-semibold ${
                              isCorrectOption
                                ? 'bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400'
                                : isSelectedByStudent
                                  ? 'bg-red-500/10 border-red-500 text-red-650 dark:text-red-400'
                                  : 'bg-white/40 dark:bg-slate-900/30 border-gray-200/40 dark:border-slate-800/40 text-gray-500'
                            }`}
                          >
                            <span>{opt}</span>
                            {isCorrectOption && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        );
                      })}
                    </div>

                    <div className="p-3.5 rounded-xl bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/10 dark:border-indigo-500/20 mt-2">
                      <p className="text-3xs font-bold uppercase text-indigo-600 dark:text-indigo-400 tracking-wider mb-1">
                        Explanation
                      </p>
                      <p className="text-xs text-gray-600 dark:text-slate-350 leading-relaxed font-medium">
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
