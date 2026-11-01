import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle, Award, RotateCcw, ChevronRight, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { QuizQuestion } from '../types';
import { useLearning } from '../context/LearningContext';

interface QuizModalProps {
  questions: QuizQuestion[];
  lessonId: string;
  courseId: string;
  lessonTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  questions,
  lessonId,
  courseId,
  lessonTitle,
  isOpen,
  onClose
}) => {
  const { saveQuizResult } = useLearning();

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [isQuizCompleted, setIsQuizCompleted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);

  if (!isOpen || !questions || questions.length === 0) return null;

  const currentQ = questions[currentIndex];
  const totalQuestions = questions.length;
  const currentSelected = selectedAnswers[currentIndex];

  const handleSelectOption = (optIndex: number) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentIndex]: optIndex
    });
  };

  const handleSubmitCurrent = () => {
    if (currentSelected === undefined) return;
    setIsAnswerSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsAnswerSubmitted(selectedAnswers[currentIndex + 1] !== undefined);
    } else {
      // Calculate final score
      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.correctIndex) {
          correctCount++;
        }
      });
      setScore(correctCount);
      setIsQuizCompleted(true);

      // Save to Firestore via LearningContext
      saveQuizResult(lessonId, courseId, correctCount, totalQuestions);

      // Confetti if passed (>= 60%)
      if (correctCount / totalQuestions >= 0.6) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setIsAnswerSubmitted(false);
    setIsQuizCompleted(false);
    setScore(0);
  };

  const percentScore = Math.round((score / totalQuestions) * 100);
  const isPassed = percentScore >= 60;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 animate-fadeIn">
      <div className="bg-white w-full max-w-lg max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-slate-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <Award className="w-5 h-5 text-blue-100" />
            </div>
            <div>
              <span className="text-[10px] font-semibold text-blue-200 uppercase tracking-wider block">
                BVSc Lesson MCQ Quiz
              </span>
              <h3 className="text-sm font-bold truncate max-w-[260px] sm:max-w-xs">{lessonTitle}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Quiz Body */}
        {!isQuizCompleted ? (
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col justify-between">
            <div>
              {/* Progress Bar & Counter */}
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2 font-medium">
                <span>Question {currentIndex + 1} of {totalQuestions}</span>
                <span className="font-semibold text-blue-600">
                  {Math.round(((currentIndex + 1) / totalQuestions) * 100)}% Complete
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4">
                <div 
                  className="h-full bg-blue-600 transition-all duration-300" 
                  style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
                />
              </div>

              {/* Question Text */}
              <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug mb-4">
                {currentQ.question}
              </h4>

              {/* Options */}
              <div className="space-y-2.5 mb-4">
                {currentQ.options.map((option, optIdx) => {
                  const isSelected = currentSelected === optIdx;
                  const isCorrect = optIdx === currentQ.correctIndex;
                  
                  let optionStyle = 'border-slate-200 bg-white hover:border-blue-400 text-slate-800';

                  if (isAnswerSubmitted) {
                    if (isCorrect) {
                      optionStyle = 'border-emerald-500 bg-emerald-50/80 text-emerald-950 font-semibold ring-1 ring-emerald-500';
                    } else if (isSelected && !isCorrect) {
                      optionStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                    } else {
                      optionStyle = 'border-slate-200 bg-slate-50 text-slate-400 opacity-60';
                    }
                  } else if (isSelected) {
                    optionStyle = 'border-blue-600 bg-blue-50/70 text-blue-900 font-medium ring-1 ring-blue-600';
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectOption(optIdx)}
                      disabled={isAnswerSubmitted}
                      className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start gap-3 transition-all ${optionStyle}`}
                    >
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                        isSelected 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="flex-1">{option}</span>
                      {isAnswerSubmitted && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      )}
                      {isAnswerSubmitted && isSelected && !isCorrect && (
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Box after submission */}
              {isAnswerSubmitted && (
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 mb-2 animate-fadeIn text-xs">
                  <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-blue-600" />
                    <span>Clinical Explanation</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed mb-2">{currentQ.explanation}</p>
                  {currentQ.referenceBook && (
                    <div className="text-[11px] text-slate-500 font-medium">
                      📖 Reference: <span className="text-slate-800">{currentQ.referenceBook}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                VCI Pattern MCQ
              </span>

              {!isAnswerSubmitted ? (
                <button
                  onClick={handleSubmitCurrent}
                  disabled={currentSelected === undefined}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold transition shadow-sm"
                >
                  Check Answer
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center gap-1 shadow-sm"
                >
                  <span>{currentIndex < totalQuestions - 1 ? 'Next Question' : 'Finish Quiz'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Quiz Results Screen */
          <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${
              isPassed ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
            }`}>
              {isPassed ? <Award className="w-10 h-10" /> : <AlertCircle className="w-10 h-10" />}
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-1">
              {isPassed ? 'Congratulations! Quiz Passed' : 'Keep Practicing, Doctor!'}
            </h3>
            
            <p className="text-xs text-slate-500 mb-4 max-w-xs">
              {isPassed 
                ? 'Your score has been permanently saved to your student profile in Cloud Firestore.'
                : 'Review the high-yield notes and retake the test to master this BVSc clinical topic.'}
            </p>

            {/* Score Pill */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 w-full max-w-xs mb-6">
              <div className="text-3xl font-extrabold text-blue-600 mb-0.5">
                {score} / {totalQuestions}
              </div>
              <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                {percentScore}% Score • {isPassed ? 'PASSED' : 'NEEDS REVISION'}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-3 w-full max-w-xs">
              <button
                onClick={handleRestart}
                className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake</span>
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-sm"
              >
                Continue Course
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
