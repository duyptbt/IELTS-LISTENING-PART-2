import React, { useState } from 'react';
import { motion, AnimatePresence } from "motion/react";
import { RotateCcw, CheckCircle2, AlertCircle, Headphones, ChevronRight, BookOpen } from 'lucide-react';
import { QUIZ_DATA } from './constants';

export default function App() {
  const [userAnswers, setUserAnswers] = useState<Record<number, string | string[]>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [showTranscript, setShowTranscript] = useState(false);

  const handleAnswerChange = (questionId: number, answer: string | string[]) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const calculateScore = () => {
    let score = 0;
    const specialIds = [15, 16, 17];
    const specialAnswers = specialIds.map(id => String(userAnswers[id] || '').toUpperCase().trim()).filter(Boolean);
    const correctSpecial = ["B", "C", "E"];
    
    // Unique correct answers provided by user for 15-17
    const uniqueUserCorrect = Array.from(new Set(specialAnswers)).filter(ans => correctSpecial.includes(ans));
    score += uniqueUserCorrect.length;

    QUIZ_DATA.questions.forEach(q => {
      if (specialIds.includes(q.id)) return; // Already handled

      const userAns = userAnswers[q.id];
      if (q.type === 'multiple-select') {
        const correct = q.correctAnswer as string[];
        const user = userAns as string[] || [];
        if (correct.length === user.length && correct.every(v => user.includes(v))) {
          score++;
        }
      } else {
        const correct = Array.isArray(q.correctAnswer) ? q.correctAnswer : [q.correctAnswer];
        const user = String(userAns).toLowerCase().trim();
        if (correct.some(v => String(v).toLowerCase().trim() === user)) {
          score++;
        }
      }
    });
    return score;
  };

  const resetQuiz = () => {
    setUserAnswers({});
    setIsSubmitted(false);
    setCurrentStep('intro');
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-orange-100">
      {/* Header */}
      <header className="border-b border-black/5 px-6 py-4 flex justify-between items-center sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
            <Headphones size={20} />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-widest text-orange-600">IELTS Listening</h1>
            <p className="text-xs text-black/40 font-medium uppercase tracking-tighter">Part 2</p>
          </div>
        </div>
        
        {currentStep !== 'intro' && (
          <button 
            onClick={resetQuiz}
            className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:text-orange-600 transition-colors"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        )}
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {currentStep === 'intro' && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-5xl font-serif italic tracking-tight leading-tight">
                  Cycling Courses <br /> in London
                </h2>
                <p className="text-lg text-black/60 max-w-xl leading-relaxed">
                  Test your listening comprehension skills with this authentic IELTS Part 2 practice. 
                  Listen and answer the questions.
                </p>
              </div>

              <button 
                onClick={() => setCurrentStep('quiz')}
                className="w-full py-5 bg-black text-white rounded-2xl font-bold uppercase tracking-[0.2em] text-sm hover:bg-orange-600 transition-all flex items-center justify-center gap-3 group"
              >
                Start Practice
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}

          {currentStep === 'quiz' && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-12"
            >
              {/* Questions */}
              <div className="space-y-16 pb-24">
                {/* Section 1: Multiple Choice */}
                <div className="space-y-8">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h3 className="text-xl font-serif italic">Questions 11-14</h3>
                    <p className="text-xs font-bold uppercase tracking-widest text-black/40 mt-1">Choose the correct letter A, B or C</p>
                  </div>
                  
                  {QUIZ_DATA.questions.filter(q => q.type === 'multiple-choice').map((q) => (
                    <div key={q.id} className="space-y-4">
                      <p className="font-medium text-lg leading-snug">
                        <span className="text-orange-500 mr-2">{q.id}.</span>
                        {q.text}
                      </p>
                      <div className="grid gap-2">
                        {q.options?.map((opt) => {
                          const letter = opt.charAt(0);
                          const isSelected = userAnswers[q.id] === letter;
                          return (
                            <button
                              key={opt}
                              onClick={() => handleAnswerChange(q.id, letter)}
                              disabled={isSubmitted}
                              className={`text-left p-4 rounded-xl border transition-all flex items-center gap-4 ${
                                isSelected 
                                  ? 'border-orange-500 bg-orange-50/50 ring-1 ring-orange-500' 
                                  : 'border-black/5 hover:border-black/20 bg-white'
                              }`}
                            >
                              <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold ${
                                isSelected ? 'bg-orange-500 border-orange-500 text-white' : 'border-black/10 text-black/40'
                              }`}>
                                {letter}
                              </div>
                              <span className="text-sm font-medium">{opt.substring(3)}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Section 2: Gapfill for 15-17 */}
                <div className="space-y-8">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h3 className="text-xl font-serif italic">Questions 15-17</h3>
                    <p className="text-xs font-bold uppercase tracking-widest text-black/40 mt-1">Choose THREE types of organizations for which CitiCyclist provides services.</p>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 bg-white border border-black/5 rounded-2xl">
                      <div className="text-sm font-medium space-y-1">
                        <p>A. training courses</p>
                        <p>B. schools</p>
                        <p>C. local councils</p>
                      </div>
                      <div className="text-sm font-medium space-y-1">
                        <p>D. individuals</p>
                        <p>E. companies</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[15, 16, 17].map((id) => (
                        <div key={id} className="flex items-center gap-4">
                          <span className="text-orange-500 font-bold w-6">{id}.</span>
                          <div className="flex-1 relative">
                            <input 
                              type="text"
                              disabled={isSubmitted}
                              maxLength={1}
                              value={(userAnswers[id] as string) || ''}
                              onChange={(e) => handleAnswerChange(id, e.target.value.toUpperCase())}
                              placeholder="Enter letter (A-E)"
                              className="w-full bg-transparent border-b-2 border-black/10 focus:border-orange-500 outline-none py-1 font-mono transition-colors uppercase"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Section 3: Note Completion */}
                <div className="space-y-8">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h3 className="text-xl font-serif italic">Questions 18-20</h3>
                    <p className="text-xs font-bold uppercase tracking-widest text-black/40 mt-1">Complete the notes below. NO MORE THAN THREE WORDS AND/OR A NUMBER</p>
                  </div>
                  
                  <div className="p-8 bg-white border border-black/5 rounded-3xl shadow-sm space-y-6">
                    <div className="flex items-center gap-2 text-black/40 text-[10px] font-bold uppercase tracking-[0.2em] border-b border-black/5 pb-4">
                      <BookOpen size={14} />
                      Booking Information
                    </div>
                    
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-bold text-black/40 w-32">Website:</span>
                        <span className="text-sm font-mono text-orange-600">citicyclist.co.uk</span>
                      </div>

                      {QUIZ_DATA.questions.filter(q => q.type === 'note-completion' && ![15, 16, 17].includes(q.id)).map((q) => (
                        <div key={q.id} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                          <label className="text-sm font-bold text-black/40 sm:w-32">
                            {q.text.replace(':', '')}:
                          </label>
                          <div className="flex-1 relative">
                            <span className="absolute left-0 -top-4 text-[10px] font-bold text-orange-500">{q.id}</span>
                            <input 
                              type="text"
                              disabled={isSubmitted}
                              value={(userAnswers[q.id] as string) || ''}
                              onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                              placeholder="Type answer here..."
                              className="w-full bg-transparent border-b-2 border-black/10 focus:border-orange-500 outline-none py-1 font-medium transition-colors"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setIsSubmitted(true);
                    setCurrentStep('result');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-5 bg-black text-white rounded-2xl font-bold uppercase tracking-[0.2em] text-sm hover:bg-orange-600 transition-all shadow-lg shadow-black/10"
                >
                  Submit Quiz
                </button>
              </div>
            </motion.div>
          )}

          {currentStep === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-12 text-center"
            >
              <div className="space-y-4">
                <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center text-white mx-auto shadow-xl shadow-orange-500/20">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-4xl font-serif italic">Practice Complete</h2>
                <div className="flex justify-center items-baseline gap-2">
                  <span className="text-7xl font-bold tracking-tighter">{calculateScore()}</span>
                  <span className="text-2xl text-black/20 font-bold">/ {QUIZ_DATA.questions.length}</span>
                </div>
              </div>

              <div className="space-y-6 max-w-xl mx-auto">
                <h3 className="font-bold uppercase tracking-widest text-xs text-black/40">Review Answers</h3>
                <div className="space-y-3">
                  {(() => {
                    const specialIds = [15, 16, 17];
                    const consumedCorrect = new Set<string>();
                    
                    return QUIZ_DATA.questions.map((q) => {
                      const userAns = userAnswers[q.id];
                      let isCorrect = false;

                      if (specialIds.includes(q.id)) {
                        const ans = String(userAns || '').toUpperCase().trim();
                        const correctOptions = q.correctAnswer as string[];
                        if (ans && correctOptions.includes(ans) && !consumedCorrect.has(ans)) {
                          isCorrect = true;
                          consumedCorrect.add(ans);
                        }
                      } else if (q.type === 'multiple-select') {
                        const correct = q.correctAnswer as string[];
                        const user = userAns as string[] || [];
                        isCorrect = correct.length === user.length && correct.every(v => user.includes(v));
                      } else {
                        const correct = Array.isArray(q.correctAnswer) ? q.correctAnswer : [q.correctAnswer];
                        const user = String(userAns).toLowerCase().trim();
                        isCorrect = correct.some(v => String(v).toLowerCase().trim() === user);
                      }

                      return (
                        <div key={q.id} className="p-6 bg-white border border-black/5 rounded-2xl space-y-4 text-left">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <span className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-xs font-bold">{q.id}</span>
                              <div>
                                <p className="text-xs font-bold text-black/40 uppercase tracking-widest">Correct Answer</p>
                                <p className="font-bold text-orange-600">
                                  {specialIds.includes(q.id) 
                                    ? `Any of: ${(q.correctAnswer as string[]).join(', ')}`
                                    : Array.isArray(q.correctAnswer) 
                                      ? q.correctAnswer.length > 1 
                                        ? `Either: ${q.correctAnswer.join(' or ')}` 
                                        : q.correctAnswer[0]
                                      : q.correctAnswer}
                                </p>
                              </div>
                            </div>
                            {isCorrect ? (
                              <div className="text-green-500 flex items-center gap-1 text-xs font-bold uppercase tracking-widest">
                                <CheckCircle2 size={14} /> Correct
                              </div>
                            ) : (
                              <div className="text-red-500 flex items-center gap-1 text-xs font-bold uppercase tracking-widest">
                                <AlertCircle size={14} /> {specialIds.includes(q.id) && (q.correctAnswer as string[]).includes(String(userAns || '').toUpperCase().trim()) ? 'Duplicate' : 'Incorrect'}
                              </div>
                            )}
                          </div>
                          
                          {q.explanation && (
                            <div className="pt-4 border-t border-black/5">
                              <p className="text-[10px] font-bold uppercase tracking-widest text-black/40 mb-1">Explanation</p>
                              <p className="text-sm text-black/60 leading-relaxed italic">
                                "{q.explanation}"
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={resetQuiz}
                  className="px-8 py-4 bg-black text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-orange-600 transition-all"
                >
                  Try Again
                </button>
                <button 
                  onClick={() => setShowTranscript(true)}
                  className="px-8 py-4 border border-black/10 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all"
                >
                  View Transcript
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Transcript Modal */}
        <AnimatePresence>
          {showTranscript && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowTranscript(false)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
              >
                <div className="p-6 border-b border-black/5 flex justify-between items-center bg-white sticky top-0">
                  <div className="flex items-center gap-2 text-orange-600">
                    <BookOpen size={18} />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Transcript</h3>
                  </div>
                  <button 
                    onClick={() => setShowTranscript(false)}
                    className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                  >
                    ×
                  </button>
                </div>
                <div className="p-8 overflow-y-auto">
                  <p className="text-sm leading-relaxed text-black/80 whitespace-pre-wrap font-medium">
                    {QUIZ_DATA.transcript}
                  </p>
                </div>
                <div className="p-6 border-t border-black/5 bg-gray-50 flex justify-end">
                  <button 
                    onClick={() => setShowTranscript(false)}
                    className="px-6 py-2 bg-black text-white rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-orange-600 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="max-w-3xl mx-auto px-6 py-12 border-t border-black/5 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-black/20">
          IELTS Practice Simulation • Powered by Gemini AI
        </p>
      </footer>
    </div>
  );
}
