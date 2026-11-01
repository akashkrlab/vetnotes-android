import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Play, 
  Lock, 
  CheckCircle2, 
  Star, 
  Users, 
  BookOpen, 
  Clock, 
  Award, 
  ChevronDown, 
  ChevronUp, 
  FileText, 
  Sparkles,
  ShieldCheck,
  Share2
} from 'lucide-react';
import { Course, Chapter, VideoLesson } from '../types';
import { useLearning } from '../context/LearningContext';
import { useAuth } from '../context/AuthContext';
import { PaymentModal } from '../components/PaymentModal';

interface CourseDetailScreenProps {
  course: Course;
  onBack: () => void;
  onSelectLesson: (courseId: string, lessonId: string) => void;
}

export const CourseDetailScreen: React.FC<CourseDetailScreenProps> = ({
  course,
  onBack,
  onSelectLesson
}) => {
  const { isCourseEnrolled, isLessonCompleted, getCourseProgressPercent, enrollInCourse } = useLearning();
  const { userProfile } = useAuth();

  const [expandedChapterIds, setExpandedChapterIds] = useState<string[]>([course.chapters[0]?.id || '']);
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);

  const isEnrolled = isCourseEnrolled(course.id);
  const progressPercent = getCourseProgressPercent(course.id);

  const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);
  const totalDuration = course.chapters.reduce((sum, ch) => sum + ch.totalDurationMinutes, 0);

  const toggleChapter = (chapterId: string) => {
    setExpandedChapterIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const handleLessonClicked = (lesson: VideoLesson) => {
    if (isEnrolled || lesson.isFreePreview || !course.isPremium) {
      onSelectLesson(course.id, lesson.id);
    } else {
      setShowPaymentModal(true);
    }
  };

  const handleStartOrEnroll = async () => {
    if (isEnrolled || !course.isPremium) {
      // Find first incomplete or first lesson
      const firstLesson = course.chapters[0]?.lessons[0];
      if (firstLesson) {
        onSelectLesson(course.id, firstLesson.id);
      }
    } else {
      setShowPaymentModal(true);
    }
  };

  return (
    <div className="flex-1 w-full pb-20 bg-slate-50/60 overflow-y-auto">
      {/* Top Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md px-4 py-2.5 border-b border-slate-100 flex items-center justify-between sticky top-0 z-20">
        <button
          onClick={onBack}
          className="p-1.5 -ml-1.5 rounded-full hover:bg-slate-100 text-slate-700 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">Course Overview</span>
        <div className="w-5"></div>
      </div>

      {/* Course Hero Banner */}
      <div className="relative aspect-video w-full bg-slate-950 overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

        {/* Play Preview Center Button */}
        <button
          onClick={handleStartOrEnroll}
          className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-105 active:scale-95"
        >
          <Play className="w-6 h-6 fill-white translate-x-0.5" />
        </button>

        {/* Badges on hero */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="bg-blue-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-full">
            {course.subjectCode}
          </span>
          <span className="bg-black/60 backdrop-blur-xs text-slate-200 text-[10px] font-semibold px-2 py-0.5 rounded-full">
            {course.year}
          </span>
        </div>

        <div className="absolute bottom-3 left-3 right-3 text-white">
          <h2 className="text-base sm:text-lg font-bold leading-tight drop-shadow-md">
            {course.title}
          </h2>
          <div className="flex items-center gap-3 text-xs text-slate-300 mt-1">
            <span className="flex items-center gap-1 text-amber-400 font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{course.rating}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-blue-400" />
              <span>{course.studentsEnrolled.toLocaleString()} Students</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span>{totalDuration} mins</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Info */}
      <div className="p-4 space-y-5">
        {/* Progress Bar (if enrolled) */}
        {isEnrolled && (
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-800 mb-1.5">
              <span>Your Course Completion</span>
              <span className="text-blue-600 font-bold">{progressPercent}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Pricing / Access Tag */}
        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Access Tier</span>
            <div className="flex items-center gap-2 mt-0.5">
              {course.isPremium ? (
                <>
                  <span className="text-lg font-extrabold text-blue-700">₹{course.priceINR}</span>
                  {course.originalPriceINR && (
                    <span className="text-xs text-slate-400 line-through">₹{course.originalPriceINR}</span>
                  )}
                  <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded">
                    Save 60%
                  </span>
                </>
              ) : (
                <span className="text-lg font-extrabold text-emerald-600">Free Lifetime Access</span>
              )}
            </div>
          </div>

          <div className="text-right">
            <span className="text-[11px] font-medium text-slate-500 block">Accreditation</span>
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1 justify-end">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>VCI MSVE Standard</span>
            </span>
          </div>
        </div>

        {/* Instructor Card */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block mb-2">
            Course Instructor
          </span>
          <div className="flex items-start gap-3">
            <img
              src={course.instructorAvatar}
              alt={course.instructorName}
              className="w-12 h-12 rounded-2xl object-cover border border-slate-200 shrink-0"
            />
            <div>
              <h3 className="text-sm font-bold text-slate-900 leading-snug">{course.instructorName}</h3>
              <p className="text-xs text-slate-600 font-medium mt-0.5">{course.instructorTitle}</p>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-1">
                <span>Top Veterinary Faculty</span>
                <span>•</span>
                <span>TANUVAS / IVRI Alumni</span>
              </div>
            </div>
          </div>
        </div>

        {/* Description & Learning Outcomes */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">About This Course</h3>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {course.description}
          </p>

          <div className="pt-2">
            <h4 className="text-xs font-bold text-slate-900 mb-2">What You Will Learn</h4>
            <div className="space-y-1.5">
              {course.whatYouWillLearn.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Course Syllabus / Chapters Accordion */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Course Syllabus ({course.chapters.length} Chapters • {totalLessons} Lessons)
            </h3>
            <span className="text-[11px] text-slate-500 font-medium">Downloadable Notes Included</span>
          </div>

          <div className="space-y-2.5">
            {course.chapters.map((chapter) => {
              const isExpanded = expandedChapterIds.includes(chapter.id);

              return (
                <div
                  key={chapter.id}
                  className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs transition"
                >
                  {/* Chapter Header */}
                  <button
                    onClick={() => toggleChapter(chapter.id)}
                    className="w-full p-3.5 text-left flex items-center justify-between hover:bg-slate-50 transition"
                  >
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 leading-snug">{chapter.title}</h4>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                        <span>{chapter.lessons.length} Lessons</span>
                        <span>•</span>
                        <span>{chapter.totalDurationMinutes} mins total</span>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </button>

                  {/* Lessons List */}
                  {isExpanded && (
                    <div className="border-t border-slate-100 divide-y divide-slate-100 bg-slate-50/50">
                      {chapter.lessons.map((lesson) => {
                        const isCompleted = isLessonCompleted(course.id, lesson.id);
                        const canAccess = isEnrolled || lesson.isFreePreview || !course.isPremium;

                        return (
                          <div
                            key={lesson.id}
                            onClick={() => handleLessonClicked(lesson)}
                            className="p-3 flex items-center justify-between hover:bg-blue-50/60 transition cursor-pointer group"
                          >
                            <div className="flex items-center gap-3 min-w-0 pr-2">
                              <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                isCompleted
                                  ? 'bg-emerald-100 text-emerald-600'
                                  : canAccess
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-slate-200 text-slate-500'
                              }`}>
                                {isCompleted ? (
                                  <CheckCircle2 className="w-4 h-4" />
                                ) : canAccess ? (
                                  <Play className="w-3.5 h-3.5 fill-current translate-x-0.5" />
                                ) : (
                                  <Lock className="w-3.5 h-3.5" />
                                )}
                              </div>

                              <div className="min-w-0">
                                <h5 className="text-xs font-semibold text-slate-900 group-hover:text-blue-700 transition truncate">
                                  {lesson.title}
                                </h5>
                                <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5">
                                  <span>{lesson.durationFormatted}</span>
                                  {lesson.notes && (
                                    <>
                                      <span>•</span>
                                      <span className="flex items-center gap-0.5 text-blue-600 font-medium">
                                        <FileText className="w-2.5 h-2.5" />
                                        PDF Notes
                                      </span>
                                    </>
                                  )}
                                  {lesson.quiz && (
                                    <>
                                      <span>•</span>
                                      <span className="text-amber-600 font-medium">MCQ Quiz</span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="shrink-0">
                              {lesson.isFreePreview && !isEnrolled && course.isPremium && (
                                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                  Preview
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white/95 backdrop-blur-md border-t border-slate-200/80 p-3 flex items-center justify-between gap-3 z-30 shadow-lg">
        <div>
          <span className="text-[10px] text-slate-500 block">Course Fee</span>
          <span className="text-sm font-extrabold text-blue-700">
            {course.isPremium ? (isEnrolled ? 'Enrolled' : `₹${course.priceINR}`) : 'Free'}
          </span>
        </div>

        <button
          onClick={handleStartOrEnroll}
          className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-1.5"
        >
          {isEnrolled ? (
            <>
              <Play className="w-4 h-4 fill-white" />
              <span>Continue Learning</span>
            </>
          ) : course.isPremium ? (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Unlock Course (₹{course.priceINR})</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-white" />
              <span>Enroll Free & Watch</span>
            </>
          )}
        </button>
      </div>

      {/* Razorpay UPI Payment Modal */}
      <PaymentModal
        course={course}
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSuccess={() => {
          // Open first lesson immediately
          const firstLesson = course.chapters[0]?.lessons[0];
          if (firstLesson) {
            onSelectLesson(course.id, firstLesson.id);
          }
        }}
      />
    </div>
  );
};
