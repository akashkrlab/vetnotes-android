import React, { useState } from 'react';
import { 
  ArrowLeft, 
  FileText, 
  Award, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Play, 
  BookOpen, 
  Sparkles,
  Download,
  ListVideo
} from 'lucide-react';
import { Course, VideoLesson } from '../types';
import { VideoPlayer } from '../components/VideoPlayer';
import { NotesViewerModal } from '../components/NotesViewerModal';
import { QuizModal } from '../components/QuizModal';
import { useLearning } from '../context/LearningContext';

interface LessonPlayerScreenProps {
  course: Course;
  lessonId: string;
  onBack: () => void;
  onSelectLesson: (courseId: string, lessonId: string) => void;
}

export const LessonPlayerScreen: React.FC<LessonPlayerScreenProps> = ({
  course,
  lessonId,
  onBack,
  onSelectLesson
}) => {
  const { isLessonCompleted, markLessonComplete } = useLearning();

  const [activeTab, setActiveTab] = useState<'overview' | 'playlist' | 'notes'>('overview');
  const [showNotesModal, setShowNotesModal] = useState<boolean>(false);
  const [showQuizModal, setShowQuizModal] = useState<boolean>(false);

  // Flatten all lessons across chapters to enable prev/next navigation
  const allLessons: { lesson: VideoLesson; chapterTitle: string }[] = [];
  course.chapters.forEach((ch) => {
    ch.lessons.forEach((l) => {
      allLessons.push({ lesson: l, chapterTitle: ch.title });
    });
  });

  const currentIndex = allLessons.findIndex((item) => item.lesson.id === lessonId);
  const currentItem = allLessons[currentIndex] || allLessons[0];
  const currentLesson = currentItem.lesson;

  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1].lesson : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1].lesson : null;

  const isCompleted = isLessonCompleted(course.id, currentLesson.id);

  const handleToggleComplete = () => {
    markLessonComplete(course.id, currentLesson.id);
  };

  return (
    <div className="flex-1 w-full bg-slate-50/60 flex flex-col overflow-y-auto">
      {/* Top Header Bar */}
      <div className="bg-white/95 backdrop-blur px-3 py-2 border-b border-slate-100 flex items-center justify-between sticky top-0 z-20 shrink-0">
        <button
          onClick={onBack}
          className="p-1 rounded-full hover:bg-slate-100 text-slate-700 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="text-center min-w-0 px-2">
          <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full truncate block max-w-[200px] mx-auto">
            {course.subjectCode} • {currentItem.chapterTitle.split(':')[0]}
          </span>
          <h3 className="text-xs font-bold text-slate-900 truncate max-w-[240px]">
            {currentLesson.title}
          </h3>
        </div>
        <div className="w-6"></div>
      </div>

      {/* Video Player Container */}
      <div className="w-full bg-black shrink-0">
        <VideoPlayer
          courseId={course.id}
          lessonId={currentLesson.id}
          lessonTitle={currentLesson.title}
          videoUrl={currentLesson.videoUrl}
          thumbnail={currentLesson.thumbnail}
          onEnded={() => {
            if (nextLesson) {
              onSelectLesson(course.id, nextLesson.id);
            }
          }}
        />
      </div>

      {/* Action Buttons Row */}
      <div className="bg-white border-b border-slate-100 px-4 py-2.5 flex items-center justify-between gap-2 shrink-0 overflow-x-auto text-xs">
        {/* Mark Completed Button */}
        <button
          onClick={handleToggleComplete}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold transition shrink-0 ${
            isCompleted
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
        >
          <CheckCircle2 className={`w-4 h-4 ${isCompleted ? 'text-emerald-600' : 'text-slate-400'}`} />
          <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
        </button>

        {/* Notes Button */}
        {currentLesson.notes && (
          <button
            onClick={() => setShowNotesModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold border border-blue-200/80 transition shrink-0"
          >
            <FileText className="w-4 h-4 text-blue-600" />
            <span>PDF Notes</span>
          </button>
        )}

        {/* Quiz Button */}
        {currentLesson.quiz && (
          <button
            onClick={() => setShowQuizModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 font-semibold border border-amber-200/80 transition shrink-0"
          >
            <Award className="w-4 h-4 text-amber-600" />
            <span>MCQ Quiz ({currentLesson.quiz.length})</span>
          </button>
        )}
      </div>

      {/* Tabs Switcher */}
      <div className="bg-white px-4 border-b border-slate-200/70 flex items-center gap-4 text-xs font-semibold shrink-0">
        <button
          onClick={() => setActiveTab('overview')}
          className={`py-2.5 border-b-2 transition ${
            activeTab === 'overview'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Overview & Key Takeaways
        </button>
        <button
          onClick={() => setActiveTab('playlist')}
          className={`py-2.5 border-b-2 transition flex items-center gap-1.5 ${
            activeTab === 'playlist'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ListVideo className="w-3.5 h-3.5" />
          <span>Playlist ({allLessons.length})</span>
        </button>
        {currentLesson.notes && (
          <button
            onClick={() => setActiveTab('notes')}
            className={`py-2.5 border-b-2 transition ${
              activeTab === 'notes'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Clinical Notes
          </button>
        )}
      </div>

      {/* Tab Contents */}
      <div className="flex-1 p-4 space-y-4">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {/* Description Card */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                Lesson Synopsis
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {currentLesson.description}
              </p>
            </div>

            {/* Key Topics List */}
            {currentLesson.keyTopics && currentLesson.keyTopics.length > 0 && (
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  <span>Key Examination Topics</span>
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {currentLesson.keyTopics.map((topic, tIdx) => (
                    <span
                      key={tIdx}
                      className="bg-blue-50 text-blue-800 text-xs px-2.5 py-1 rounded-lg border border-blue-100 font-medium"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Downloadable Notes Preview Callout */}
            {currentLesson.notes && (
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 rounded-2xl shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-blue-200 font-bold uppercase tracking-wider block">
                    VCI High-Yield Document
                  </span>
                  <h4 className="text-sm font-bold mt-0.5">{currentLesson.notes.title}</h4>
                  <p className="text-xs text-blue-100 mt-0.5">
                    {currentLesson.notes.pages} pages • Includes anatomical points & clinical pearls
                  </p>
                </div>
                <button
                  onClick={() => setShowNotesModal(true)}
                  className="px-3.5 py-2 bg-white text-blue-700 rounded-xl text-xs font-bold transition hover:bg-blue-50 shrink-0 flex items-center gap-1 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>View PDF</span>
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'playlist' && (
          <div className="space-y-2">
            {allLessons.map((item, idx) => {
              const isPlayingNow = item.lesson.id === currentLesson.id;
              const lessonDone = isLessonCompleted(course.id, item.lesson.id);

              return (
                <div
                  key={item.lesson.id}
                  onClick={() => onSelectLesson(course.id, item.lesson.id)}
                  className={`p-3 rounded-2xl border transition flex items-center justify-between cursor-pointer ${
                    isPlayingNow
                      ? 'bg-blue-50/80 border-blue-300 ring-1 ring-blue-400'
                      : 'bg-white border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                      isPlayingNow
                        ? 'bg-blue-600 text-white'
                        : lessonDone
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {lessonDone ? '✓' : idx + 1}
                    </span>

                    <div className="min-w-0">
                      <h5 className={`text-xs font-semibold truncate ${
                        isPlayingNow ? 'text-blue-900 font-bold' : 'text-slate-800'
                      }`}>
                        {item.lesson.title}
                      </h5>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                        <span>{item.lesson.durationFormatted}</span>
                        <span>•</span>
                        <span className="truncate">{item.chapterTitle}</span>
                      </div>
                    </div>
                  </div>

                  {isPlayingNow && (
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full shrink-0">
                      Now Playing
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'notes' && currentLesson.notes && (
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="text-sm font-bold text-slate-900">{currentLesson.notes.title}</h4>
                <span className="text-xs text-slate-500">
                  {currentLesson.notes.pages} Pages • {currentLesson.notes.fileSize}
                </span>
              </div>
              <button
                onClick={() => setShowNotesModal(true)}
                className="px-3 py-1.5 bg-blue-600 text-white rounded-xl text-xs font-semibold hover:bg-blue-700 transition"
              >
                Open Fullscreen
              </button>
            </div>

            <div className="space-y-2 pt-1">
              <h5 className="text-xs font-bold text-slate-800">Quick High-Yield Review</h5>
              {currentLesson.notes.highYieldBullets.slice(0, 3).map((b, bIdx) => (
                <p key={bIdx} className="text-xs text-slate-600 leading-relaxed">
                  • {b}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Prev / Next Bottom Toolbar */}
      <div className="bg-white border-t border-slate-200/80 p-3 flex items-center justify-between shrink-0 shadow-sm">
        <button
          onClick={() => prevLesson && onSelectLesson(course.id, prevLesson.id)}
          disabled={!prevLesson}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 disabled:opacity-40 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <span className="text-xs text-slate-400 font-medium">
          Lesson {currentIndex + 1} of {allLessons.length}
        </span>

        <button
          onClick={() => nextLesson && onSelectLesson(course.id, nextLesson.id)}
          disabled={!nextLesson}
          className="flex items-center gap-1 px-4 py-1.5 rounded-xl bg-blue-600 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold hover:bg-blue-700 transition shadow-xs"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Notes Modal */}
      {currentLesson.notes && (
        <NotesViewerModal
          note={currentLesson.notes}
          lessonTitle={currentLesson.title}
          courseTitle={course.title}
          isOpen={showNotesModal}
          onClose={() => setShowNotesModal(false)}
        />
      )}

      {/* Quiz Modal */}
      {currentLesson.quiz && (
        <QuizModal
          questions={currentLesson.quiz}
          lessonId={currentLesson.id}
          courseId={course.id}
          lessonTitle={currentLesson.title}
          isOpen={showQuizModal}
          onClose={() => setShowQuizModal(false)}
        />
      )}
    </div>
  );
};
