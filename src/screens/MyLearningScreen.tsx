import React, { useState } from 'react';
import { 
  GraduationCap, 
  Play, 
  Clock, 
  CheckCircle2, 
  Award, 
  BookOpen, 
  ChevronRight, 
  Sparkles,
  Download
} from 'lucide-react';
import { COURSES_DATA } from '../data/coursesData';
import { useLearning } from '../context/LearningContext';
import { useAuth } from '../context/AuthContext';

interface MyLearningScreenProps {
  onSelectCourse: (courseId: string) => void;
  onSelectLesson: (courseId: string, lessonId: string) => void;
  onExploreCourses: () => void;
}

export const MyLearningScreen: React.FC<MyLearningScreenProps> = ({
  onSelectCourse,
  onSelectLesson,
  onExploreCourses
}) => {
  const { recentlyWatched, getCourseProgressPercent, isCourseEnrolled } = useLearning();
  const { userProfile } = useAuth();

  const [activeTab, setActiveTab] = useState<'enrolled' | 'history'>('enrolled');

  // Filter courses that user is enrolled in
  const enrolledCourses = COURSES_DATA.filter((c) => isCourseEnrolled(c.id));

  // Count completed courses (100%)
  const completedCoursesCount = enrolledCourses.filter(
    (c) => getCourseProgressPercent(c.id) === 100
  ).length;

  return (
    <div className="flex-1 w-full pb-8 bg-slate-50/60 overflow-y-auto">
      {/* Top Header */}
      <div className="bg-white px-4 pt-4 pb-2 border-b border-slate-200/80 sticky top-0 z-10 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">My BVSc Learning</h2>
            <p className="text-xs text-slate-500">Tracked in Google Cloud Firestore</p>
          </div>
          <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-xl border border-blue-200/60 flex items-center gap-1">
            <Award className="w-3.5 h-3.5" />
            <span>{completedCoursesCount} Certified</span>
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 pt-1 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('enrolled')}
            className={`flex-1 py-2 text-center rounded-xl transition ${
              activeTab === 'enrolled'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Enrolled Courses ({enrolledCourses.length})
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2 text-center rounded-xl transition ${
              activeTab === 'history'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Watch History ({recentlyWatched.length})
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {activeTab === 'enrolled' && (
          <div>
            {enrolledCourses.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200 p-6">
                <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-slate-800">No courses enrolled yet</h4>
                <p className="text-xs text-slate-500 mt-1 mb-4">
                  Browse our high-yield BVSc catalog and enroll in free or premium courses.
                </p>
                <button
                  onClick={onExploreCourses}
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-semibold shadow-xs"
                >
                  Browse Courses
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {enrolledCourses.map((course) => {
                  const percent = getCourseProgressPercent(course.id);
                  const isDone = percent === 100;

                  return (
                    <div
                      key={course.id}
                      onClick={() => onSelectCourse(course.id)}
                      className="bg-white rounded-2xl border border-slate-200/80 p-3.5 shadow-xs hover:border-blue-400 transition cursor-pointer group"
                    >
                      <div className="flex gap-3">
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-20 h-20 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-1.5 mb-1">
                              <span className="text-[9px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200/60 uppercase">
                                {course.subjectCode}
                              </span>
                              <span className="text-[10px] text-slate-400">{course.year}</span>
                            </div>
                            <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-700 transition truncate">
                              {course.title}
                            </h4>
                            <p className="text-[11px] text-slate-500 truncate mt-0.5">
                              {course.instructorName.split(',')[0]}
                            </p>
                          </div>

                          {/* Progress bar */}
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-[10px] font-semibold text-slate-600 mb-1">
                              <span>Progress</span>
                              <span className={isDone ? 'text-emerald-600 font-bold' : 'text-blue-600'}>
                                {percent}% {isDone && '• Completed'}
                              </span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                  isDone ? 'bg-emerald-500' : 'bg-blue-600'
                                }`}
                                style={{ width: `${percent}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div>
            {recentlyWatched.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200 p-6">
                <Clock className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-slate-800">No watch history yet</h4>
                <p className="text-xs text-slate-500 mt-1 mb-4">
                  Start watching video lessons to resume them from any point.
                </p>
                <button
                  onClick={onExploreCourses}
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-semibold shadow-xs"
                >
                  Start Watching
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {recentlyWatched.map((item) => (
                  <div
                    key={item.lessonId}
                    onClick={() => onSelectLesson(item.courseId, item.lessonId)}
                    className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs hover:border-blue-400 transition cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative w-16 h-12 rounded-xl overflow-hidden bg-slate-900 shrink-0">
                        <img
                          src={item.thumbnail}
                          alt={item.lessonTitle}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <Play className="w-4 h-4 text-white fill-white" />
                        </div>
                      </div>

                      <div className="min-w-0">
                        <span className="text-[9px] font-bold text-blue-700 uppercase bg-blue-50 px-1.5 py-0.2 rounded">
                          {item.subjectCode}
                        </span>
                        <h4 className="text-xs font-bold text-slate-900 truncate group-hover:text-blue-700 transition mt-0.5">
                          {item.lessonTitle}
                        </h4>
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                          <span>{item.percent}% watched</span>
                          <span>•</span>
                          <span>{item.durationFormatted}</span>
                        </div>
                      </div>
                    </div>

                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 transition" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
