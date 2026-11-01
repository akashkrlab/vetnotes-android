import React, { useState } from 'react';
import { Award, CheckCircle2, ChevronRight, HelpCircle, BookOpen, Star, Sparkles } from 'lucide-react';
import { COURSES_DATA } from '../data/coursesData';
import { QuizQuestion, VideoLesson } from '../types';
import { QuizModal } from '../components/QuizModal';
import { useLearning } from '../context/LearningContext';

export const QuizzesScreen: React.FC = () => {
  const { quizAttempts } = useLearning();

  const [selectedQuiz, setSelectedQuiz] = useState<{
    questions: QuizQuestion[];
    lessonId: string;
    courseId: string;
    lessonTitle: string;
  } | null>(null);

  // Extract all quizzes across all courses and lessons
  const quizList: {
    courseId: string;
    courseTitle: string;
    subjectCode: string;
    lessonId: string;
    lessonTitle: string;
    questions: QuizQuestion[];
  }[] = [];

  COURSES_DATA.forEach((course) => {
    course.chapters.forEach((chapter) => {
      chapter.lessons.forEach((lesson) => {
        if (lesson.quiz && lesson.quiz.length > 0) {
          quizList.push({
            courseId: course.id,
            courseTitle: course.title,
            subjectCode: course.subjectCode,
            lessonId: lesson.id,
            lessonTitle: lesson.title,
            questions: lesson.quiz
          });
        }
      });
    });
  });

  return (
    <div className="flex-1 w-full pb-8 bg-slate-50/60 overflow-y-auto">
      {/* Header */}
      <div className="bg-white px-4 pt-4 pb-3 border-b border-slate-200/80 sticky top-0 z-10 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">VCI Clinical MCQ Bank</h2>
            <p className="text-xs text-slate-500">Practice objective tests for BVSc annuals & ICAR-JRF</p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Banner */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white p-4 rounded-2xl shadow-sm space-y-1">
          <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>High-Yield Veterinary Question Bank</span>
          </div>
          <h3 className="text-sm font-bold">Master Case Scenarios & Clinical Diagnostics</h3>
          <p className="text-xs text-blue-100">
            Immediate textbook citations (Sisson & Grossman, Hall & Clarke, Adams Pharmacology).
          </p>
        </div>

        {/* Quizzes List */}
        <div className="space-y-3">
          {quizList.map((item) => {
            const attempts = quizAttempts[item.lessonId] || [];
            const latestAttempt = attempts[0];

            return (
              <div
                key={item.lessonId}
                onClick={() => setSelectedQuiz({
                  questions: item.questions,
                  lessonId: item.lessonId,
                  courseId: item.courseId,
                  lessonTitle: item.lessonTitle
                })}
                className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs hover:border-blue-400 hover:shadow-sm transition cursor-pointer flex items-center justify-between group"
              >
                <div className="min-w-0 pr-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[9px] font-bold text-blue-700 uppercase bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200/60">
                      {item.subjectCode}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {item.questions.length} MCQs
                    </span>
                    {latestAttempt && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                        latestAttempt.passed
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}>
                        Score: {latestAttempt.score}/{latestAttempt.totalQuestions}
                      </span>
                    )}
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-700 transition leading-snug">
                    {item.lessonTitle}
                  </h4>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {item.courseTitle}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-3 py-1.5 bg-blue-600 group-hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow-xs">
                    {latestAttempt ? 'Retake' : 'Start'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quiz Modal */}
      {selectedQuiz && (
        <QuizModal
          questions={selectedQuiz.questions}
          lessonId={selectedQuiz.lessonId}
          courseId={selectedQuiz.courseId}
          lessonTitle={selectedQuiz.lessonTitle}
          isOpen={!!selectedQuiz}
          onClose={() => setSelectedQuiz(null)}
        />
      )}
    </div>
  );
};
