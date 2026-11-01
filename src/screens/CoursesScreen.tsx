import React, { useState } from 'react';
import { Search, Filter, BookOpen, Star, Sparkles, Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import { Course, BVScYear } from '../types';
import { COURSES_DATA, SUBJECTS_DATA } from '../data/coursesData';
import { useLearning } from '../context/LearningContext';

interface CoursesScreenProps {
  onSelectCourse: (courseId: string) => void;
  selectedSubjectId?: string | null;
}

export const CoursesScreen: React.FC<CoursesScreenProps> = ({
  onSelectCourse,
  selectedSubjectId: initialSubjectId
}) => {
  const { isCourseEnrolled } = useLearning();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSubject, setSelectedSubject] = useState<string>(initialSubjectId || 'all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedTier, setSelectedTier] = useState<'all' | 'free' | 'premium'>('all');

  const filteredCourses = COURSES_DATA.filter((course) => {
    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = course.title.toLowerCase().includes(q);
      const matchSubtitle = course.subtitle.toLowerCase().includes(q);
      const matchSubject = course.subjectName.toLowerCase().includes(q) || course.subjectCode.toLowerCase().includes(q);
      const matchInstructor = course.instructorName.toLowerCase().includes(q);
      if (!matchTitle && !matchSubtitle && !matchSubject && !matchInstructor) {
        return false;
      }
    }

    // Subject filter
    if (selectedSubject !== 'all' && course.subjectId !== selectedSubject) {
      return false;
    }

    // Year filter
    if (selectedYear !== 'all' && course.year !== selectedYear) {
      return false;
    }

    // Tier filter
    if (selectedTier === 'free' && course.isPremium) return false;
    if (selectedTier === 'premium' && !course.isPremium) return false;

    return true;
  });

  return (
    <div className="flex-1 w-full pb-8 bg-slate-50/60 overflow-y-auto">
      {/* Header & Search */}
      <div className="bg-white px-4 pt-4 pb-3 border-b border-slate-200/80 sticky top-0 z-10 shadow-xs">
        <h2 className="text-lg font-bold text-slate-900 mb-2">BVSc Course Catalog</h2>
        
        {/* Search Input */}
        <div className="relative mb-3">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search anatomy, surgery, pathology, drugs..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-600 focus:bg-white"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-2.5 text-xs text-slate-400 hover:text-slate-600"
            >
              Clear
            </button>
          )}
        </div>

        {/* Year Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
          {['all', '1st Year', '2nd Year', '4th Year', '5th & Internship'].map((year) => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition ${
                selectedYear === year
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {year === 'all' ? 'All Professional Years' : year}
            </button>
          ))}
        </div>
      </div>

      {/* Secondary Subject & Tier Chips */}
      <div className="px-4 py-2.5 flex items-center justify-between gap-2 overflow-x-auto text-xs border-b border-slate-100">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSelectedSubject('all')}
            className={`px-2.5 py-0.5 rounded-lg text-[11px] font-medium transition ${
              selectedSubject === 'all'
                ? 'bg-blue-100 text-blue-700 font-bold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            All Subjects
          </button>
          {SUBJECTS_DATA.map((sub) => (
            <button
              key={sub.id}
              onClick={() => setSelectedSubject(sub.id)}
              className={`px-2.5 py-0.5 rounded-lg text-[11px] font-medium whitespace-nowrap transition ${
                selectedSubject === sub.id
                  ? 'bg-blue-100 text-blue-700 font-bold'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {sub.code}
            </button>
          ))}
        </div>

        {/* Free vs Premium Toggle */}
        <div className="flex items-center bg-slate-100 p-0.5 rounded-lg shrink-0">
          <button
            onClick={() => setSelectedTier('all')}
            className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition ${
              selectedTier === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setSelectedTier('free')}
            className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition ${
              selectedTier === 'free' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500'
            }`}
          >
            Free
          </button>
          <button
            onClick={() => setSelectedTier('premium')}
            className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition ${
              selectedTier === 'premium' ? 'bg-white text-amber-700 shadow-xs' : 'text-slate-500'
            }`}
          >
            Pro
          </button>
        </div>
      </div>

      {/* Courses List */}
      <div className="p-4 space-y-3.5">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Showing {filteredCourses.length} accredited courses</span>
          <span className="text-[11px]">VCI MSVE 2016 Compliant</span>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200 p-6">
            <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h4 className="text-sm font-bold text-slate-800">No courses match your filter</h4>
            <p className="text-xs text-slate-500 mt-1 mb-4">Try clearing your search query or switching subject tabs.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSubject('all');
                setSelectedYear('all');
                setSelectedTier('all');
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-semibold shadow-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredCourses.map((course) => {
            const isEnrolled = isCourseEnrolled(course.id);
            const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);

            return (
              <div
                key={course.id}
                onClick={() => onSelectCourse(course.id)}
                className="bg-white rounded-2xl border border-slate-200/80 p-3.5 shadow-xs hover:border-blue-400 hover:shadow-md transition cursor-pointer group flex flex-col sm:flex-row gap-3.5"
              >
                {/* Thumbnail */}
                <div className="relative w-full sm:w-44 h-32 rounded-xl overflow-hidden bg-slate-900 shrink-0">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                  <div className="absolute top-2 left-2 flex items-center gap-1">
                    {course.isPremium ? (
                      <span className="bg-amber-500 text-slate-950 font-extrabold text-[9px] px-1.5 py-0.5 rounded shadow">
                        PRO • ₹{course.priceINR}
                      </span>
                    ) : (
                      <span className="bg-emerald-600 text-white font-extrabold text-[9px] px-1.5 py-0.5 rounded shadow">
                        FREE
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-2 left-2 right-2 text-white flex items-center justify-between text-[10px] font-semibold">
                    <span>{course.subjectCode}</span>
                    <span>{totalLessons} Lessons</span>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200/60">
                        {course.year}
                      </span>
                      <div className="flex items-center gap-1 text-[11px] text-amber-500 font-bold ml-auto">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{course.rating}</span>
                        <span className="text-slate-400 font-normal">({course.reviewCount})</span>
                      </div>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-1">
                      {course.title}
                    </h3>

                    <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                      {course.subtitle}
                    </p>
                  </div>

                  {/* Footer bar */}
                  <div className="pt-2.5 mt-2 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={course.instructorAvatar}
                        alt={course.instructorName}
                        className="w-5 h-5 rounded-full object-cover"
                      />
                      <span className="text-[11px] text-slate-600 font-medium truncate max-w-[140px]">
                        {course.instructorName.split(',')[0]}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {isEnrolled ? (
                        <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Enrolled
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-blue-600 flex items-center gap-0.5">
                          <span>{course.isPremium ? `₹${course.priceINR}` : 'Start Free'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
