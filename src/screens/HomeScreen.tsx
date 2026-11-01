import React from 'react';
import { 
  Play, 
  BookOpen, 
  ChevronRight, 
  Clock, 
  Award, 
  Star, 
  Sparkles, 
  Users, 
  CheckCircle2,
  FileText,
  Activity,
  ArrowRight
} from 'lucide-react';
import { Subject, Course, VideoLesson } from '../types';
import { SUBJECTS_DATA, COURSES_DATA } from '../data/coursesData';
import { useLearning } from '../context/LearningContext';
import { useAuth } from '../context/AuthContext';

interface HomeScreenProps {
  onSelectCourse: (courseId: string) => void;
  onSelectLesson: (courseId: string, lessonId: string) => void;
  onSelectSubject: (subjectId: string) => void;
  onViewAllCourses: () => void;
  onOpenQuizzes: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onSelectCourse,
  onSelectLesson,
  onSelectSubject,
  onViewAllCourses,
  onOpenQuizzes
}) => {
  const { recentlyWatched, getCourseProgressPercent } = useLearning();
  const { userProfile } = useAuth();

  const featuredCourses = COURSES_DATA.filter((c) => c.isFeatured);

  return (
    <div className="flex-1 w-full pb-8 bg-slate-50/60 overflow-y-auto">
      {/* Student Welcome Banner */}
      <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 text-white p-5 pt-4 rounded-b-3xl shadow-lg relative overflow-hidden">
        {/* Background decorative veterinary pulse */}
        <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-blue-200 tracking-wider uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Veterinary Council of India (VCI) Syllabus</span>
            </span>
            <span className="bg-white/15 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-full border border-white/20">
              {userProfile?.yearOfStudy || 'BVSc Scholar'}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-1 text-white">
            Hello, {userProfile?.fullName ? userProfile.fullName.split(' ')[0] : 'Future Vet Doctor'}! 🐾
          </h2>
          <p className="text-xs text-blue-100 max-w-sm mb-4 leading-relaxed">
            {userProfile?.college || 'TANUVAS Chennai'} • Master bovine anatomy, surgery, & pharmacology with clinical video lessons.
          </p>

          {/* Quick Stats Pill */}
          <div className="grid grid-cols-3 gap-2 bg-white/10 backdrop-blur-md rounded-2xl p-2.5 border border-white/15 text-center">
            <div>
              <div className="text-base font-extrabold text-white">10</div>
              <div className="text-[10px] text-blue-200 font-medium">VCI Subjects</div>
            </div>
            <div className="border-x border-white/15">
              <div className="text-base font-extrabold text-white">100%</div>
              <div className="text-[10px] text-blue-200 font-medium">Video Lectures</div>
            </div>
            <div>
              <div className="text-base font-extrabold text-amber-300">Free/Pro</div>
              <div className="text-[10px] text-blue-200 font-medium">BVSc Notes</div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-6 mt-4">
        {/* Recently Watched Lessons Carousel */}
        {recentlyWatched.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">Recently Watched Lessons</h3>
              </div>
              <span className="text-[11px] text-slate-500 font-medium">Resume Playback</span>
            </div>

            <div className="space-y-2.5">
              {recentlyWatched.slice(0, 2).map((item) => (
                <div
                  key={item.lessonId}
                  onClick={() => onSelectLesson(item.courseId, item.lessonId)}
                  className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs hover:border-blue-300 transition flex items-center gap-3 cursor-pointer group"
                >
                  <div className="relative w-20 h-14 rounded-xl overflow-hidden shrink-0 bg-slate-900">
                    <img
                      src={item.thumbnail}
                      alt={item.lessonTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-blue-600/90 text-white flex items-center justify-center shadow">
                        <Play className="w-3 h-3 fill-white translate-x-0.5" />
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[9px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200/60 uppercase">
                        {item.subjectCode}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">• {item.durationFormatted}</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 truncate group-hover:text-blue-700 transition-colors">
                      {item.lessonTitle}
                    </h4>

                    {/* Progress Bar */}
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600 rounded-full"
                          style={{ width: `${item.percent}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-bold text-blue-600 font-mono">
                        {item.percent}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Subjects Grid */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-blue-600" />
              <span>BVSc Subjects</span>
            </h3>
            <button
              onClick={onViewAllCourses}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-0.5"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {SUBJECTS_DATA.slice(0, 4).map((subject) => (
              <button
                key={subject.id}
                onClick={() => onSelectSubject(subject.id)}
                className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs hover:border-blue-400 hover:shadow-sm text-left transition group flex flex-col justify-between"
              >
                <div>
                  <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${subject.color} text-white flex items-center justify-center font-bold text-xs shadow-xs mb-2`}>
                    {subject.code}
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                    {subject.name}
                  </h4>
                  <span className="text-[10px] text-slate-500 block mt-0.5">
                    {subject.year}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 text-[10px] text-blue-700 font-semibold">
                  <span>{subject.courseCount} Courses</span>
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Featured Courses Carousel */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                <span>Featured Courses</span>
              </h3>
              <p className="text-[11px] text-slate-500">Taught by renowned Veterinary Professors</p>
            </div>
            <button
              onClick={onViewAllCourses}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-0.5"
            >
              <span>Explore</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3.5">
            {featuredCourses.map((course) => {
              const progressPercent = getCourseProgressPercent(course.id);
              const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);

              return (
                <div
                  key={course.id}
                  onClick={() => onSelectCourse(course.id)}
                  className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:border-blue-400 hover:shadow-md transition cursor-pointer group"
                >
                  {/* Thumbnail & Badges */}
                  <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>

                    {/* Free or Premium Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      {course.isPremium ? (
                        <span className="bg-amber-500 text-slate-950 font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-sm">
                          PREMIUM • ₹{course.priceINR}
                        </span>
                      ) : (
                        <span className="bg-emerald-500 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-sm">
                          FREE COURSE
                        </span>
                      )}
                      <span className="bg-black/60 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                        {course.subjectCode}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <div className="flex items-center gap-1 text-[11px] text-amber-300 font-semibold mb-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{course.rating}</span>
                        <span className="text-slate-300">({course.reviewCount})</span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-300">{totalLessons} Video Lessons</span>
                      </div>
                      <h4 className="text-sm font-bold leading-snug line-clamp-1">
                        {course.title}
                      </h4>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-3.5">
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                      {course.subtitle}
                    </p>

                    {/* Instructor Info */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-2">
                        <img
                          src={course.instructorAvatar}
                          alt={course.instructorName}
                          className="w-6 h-6 rounded-full object-cover border border-slate-200"
                        />
                        <span className="text-xs font-semibold text-slate-800 truncate max-w-[170px]">
                          {course.instructorName.split(',')[0]}
                        </span>
                      </div>

                      <span className="text-xs font-bold text-blue-600 flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                        <span>View</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quick Quiz & Notes Banner */}
        <section className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/80 rounded-2xl p-4 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider">
              ICAR-JRF & BVSc Finals
            </span>
            <h4 className="text-xs font-bold text-slate-900">Practice VCI Clinical MCQs</h4>
            <p className="text-[11px] text-slate-600">Test your diagnosis, anatomy landmarks & dosages</p>
          </div>
          <button
            onClick={onOpenQuizzes}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition shadow-sm shrink-0 flex items-center gap-1.5"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Start Test</span>
          </button>
        </section>
      </div>
    </div>
  );
};
