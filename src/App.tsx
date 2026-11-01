import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LearningProvider } from './context/LearningContext';
import { AndroidFrame } from './components/AndroidFrame';
import { TopAppBar } from './components/TopAppBar';
import { BottomNav, NavTab } from './components/BottomNav';
import { HomeScreen } from './screens/HomeScreen';
import { CoursesScreen } from './screens/CoursesScreen';
import { CourseDetailScreen } from './screens/CourseDetailScreen';
import { LessonPlayerScreen } from './screens/LessonPlayerScreen';
import { MyLearningScreen } from './screens/MyLearningScreen';
import { QuizzesScreen } from './screens/QuizzesScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { AuthScreen } from './screens/AuthScreen';
import { AndroidProjectModal } from './components/AndroidProjectModal';
import { COURSES_DATA } from './data/coursesData';

function AppContent() {
  const [currentTab, setCurrentTab] = useState<NavTab>('home');
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [filterSubjectId, setFilterSubjectId] = useState<string | null>(null);

  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isProjectCodeOpen, setIsProjectCodeOpen] = useState<boolean>(false);

  // Find active course object
  const activeCourse = activeCourseId 
    ? COURSES_DATA.find((c) => c.id === activeCourseId) || null 
    : null;

  // Handlers
  const handleSelectCourse = (courseId: string) => {
    setActiveCourseId(courseId);
    setActiveLessonId(null);
  };

  const handleSelectLesson = (courseId: string, lessonId: string) => {
    setActiveCourseId(courseId);
    setActiveLessonId(lessonId);
  };

  const handleSelectSubject = (subjectId: string) => {
    setFilterSubjectId(subjectId);
    setActiveCourseId(null);
    setActiveLessonId(null);
    setCurrentTab('courses');
  };

  const handleBackFromCourse = () => {
    setActiveCourseId(null);
    setActiveLessonId(null);
  };

  const handleBackFromLesson = () => {
    setActiveLessonId(null);
  };

  const handleSelectTab = (tab: NavTab) => {
    setCurrentTab(tab);
    setActiveCourseId(null);
    setActiveLessonId(null);
  };

  // Render active screen
  const renderScreen = () => {
    // 1. If active lesson is selected, show Video Lesson Player Screen
    if (activeCourse && activeLessonId) {
      return (
        <LessonPlayerScreen
          course={activeCourse}
          lessonId={activeLessonId}
          onBack={handleBackFromLesson}
          onSelectLesson={handleSelectLesson}
        />
      );
    }

    // 2. If active course is selected, show Course Detail Screen
    if (activeCourse) {
      return (
        <CourseDetailScreen
          course={activeCourse}
          onBack={handleBackFromCourse}
          onSelectLesson={handleSelectLesson}
        />
      );
    }

    // 3. Otherwise show tab screen
    switch (currentTab) {
      case 'home':
        return (
          <HomeScreen
            onSelectCourse={handleSelectCourse}
            onSelectLesson={handleSelectLesson}
            onSelectSubject={handleSelectSubject}
            onViewAllCourses={() => {
              setFilterSubjectId(null);
              setCurrentTab('courses');
            }}
            onOpenQuizzes={() => setCurrentTab('quizzes')}
          />
        );
      case 'courses':
        return (
          <CoursesScreen
            onSelectCourse={handleSelectCourse}
            selectedSubjectId={filterSubjectId}
          />
        );
      case 'learning':
        return (
          <MyLearningScreen
            onSelectCourse={handleSelectCourse}
            onSelectLesson={handleSelectLesson}
            onExploreCourses={() => {
              setFilterSubjectId(null);
              setCurrentTab('courses');
            }}
          />
        );
      case 'quizzes':
        return <QuizzesScreen />;
      case 'profile':
        return (
          <ProfileScreen
            onOpenAuth={() => setIsAuthOpen(true)}
            onOpenProjectCode={() => setIsProjectCodeOpen(true)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <AndroidFrame onOpenProjectCode={() => setIsProjectCodeOpen(true)}>
      {/* Top App Bar (shown unless inside active full lesson player) */}
      {!activeLessonId && (
        <TopAppBar
          title="VetNotes"
          subtitle="BVSc & AH India"
          onSearchClick={() => setCurrentTab('courses')}
          onProfileClick={() => setCurrentTab('profile')}
          onOpenProjectCode={() => setIsProjectCodeOpen(true)}
        />
      )}

      {/* Main Screen Content */}
      <div className="flex-1 w-full overflow-hidden flex flex-col relative">
        {renderScreen()}
      </div>

      {/* Bottom Navigation Bar (shown when not in full lesson playback) */}
      {!activeLessonId && (
        <BottomNav
          currentTab={currentTab}
          onSelectTab={handleSelectTab}
        />
      )}

      {/* Auth Modal */}
      <AuthScreen
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      {/* Android Kotlin Project Source Code Modal */}
      <AndroidProjectModal
        isOpen={isProjectCodeOpen}
        onClose={() => setIsProjectCodeOpen(false)}
      />
    </AndroidFrame>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LearningProvider>
        <AppContent />
      </LearningProvider>
    </AuthProvider>
  );
}
