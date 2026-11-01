import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { doc, getDoc, setDoc, updateDoc, collection, getDocs, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../services/firebase';
import { useAuth } from './AuthContext';
import { Course, CourseProgress, QuizAttempt, VideoLesson } from '../types';
import { COURSES_DATA } from '../data/coursesData';

export interface RecentlyWatchedItem {
  courseId: string;
  courseTitle: string;
  subjectCode: string;
  lessonId: string;
  lessonTitle: string;
  thumbnail: string;
  durationFormatted: string;
  lastPositionSeconds: number;
  totalDurationSeconds: number;
  percent: number;
  watchedAt: string;
}

interface LearningContextType {
  progressMap: Record<string, CourseProgress>; // courseId -> CourseProgress
  recentlyWatched: RecentlyWatchedItem[];
  quizAttempts: Record<string, QuizAttempt[]>; // lessonId -> attempts
  markLessonComplete: (courseId: string, lessonId: string) => Promise<void>;
  savePlaybackPosition: (courseId: string, lessonId: string, seconds: number, totalSeconds: number) => Promise<void>;
  saveQuizResult: (lessonId: string, courseId: string, score: number, totalQuestions: number) => Promise<void>;
  isLessonCompleted: (courseId: string, lessonId: string) => boolean;
  getCourseProgressPercent: (courseId: string) => number;
  getLastPlaybackPosition: (courseId: string, lessonId: string) => number;
  enrollInCourse: (courseId: string) => Promise<void>;
  isCourseEnrolled: (courseId: string) => boolean;
}

const LearningContext = createContext<LearningContextType | undefined>(undefined);

const LOCAL_STORAGE_PROGRESS_KEY = 'vetnotes_progress_cache';
const LOCAL_STORAGE_RECENT_KEY = 'vetnotes_recent_cache';
const LOCAL_STORAGE_QUIZ_KEY = 'vetnotes_quiz_cache';

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, userProfile, updateStudentProfile } = useAuth();
  const [progressMap, setProgressMap] = useState<Record<string, CourseProgress>>(() => {
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_PROGRESS_KEY);
      return cached ? JSON.parse(cached) : {};
    } catch {
      return {};
    }
  });

  const [recentlyWatched, setRecentlyWatched] = useState<RecentlyWatchedItem[]>(() => {
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_RECENT_KEY);
      if (cached) return JSON.parse(cached);
      // Default initial mock recently watched so student sees realistic BVSc history on day one
      return [
        {
          courseId: 'course-van-01',
          courseTitle: 'Bovine Osteology & Arthrology Masterclass',
          subjectCode: 'VAN-111',
          lessonId: 'van-les-101',
          lessonTitle: '1.1 Bovine Scapula & Humerus: Features, Tubercles & Palpation',
          thumbnail: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=500&auto=format&fit=crop&q=80',
          durationFormatted: '16:20',
          lastPositionSeconds: 420,
          totalDurationSeconds: 980,
          percent: 43,
          watchedAt: new Date(Date.now() - 3600000 * 4).toISOString()
        },
        {
          courseId: 'course-vsr-01',
          courseTitle: 'Veterinary General Surgery & Ruminant Laparotomy',
          subjectCode: 'VSR-411',
          lessonId: 'vsr-les-201',
          lessonTitle: '1.1 Paravertebral Nerve Block: Proximal vs Distal',
          thumbnail: 'https://images.unsplash.com/photo-1583912267670-6575ad362e49?w=500&auto=format&fit=crop&q=80',
          durationFormatted: '17:40',
          lastPositionSeconds: 610,
          totalDurationSeconds: 1060,
          percent: 58,
          watchedAt: new Date(Date.now() - 3600000 * 24).toISOString()
        }
      ];
    } catch {
      return [];
    }
  });

  const [quizAttempts, setQuizAttempts] = useState<Record<string, QuizAttempt[]>>(() => {
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_QUIZ_KEY);
      return cached ? JSON.parse(cached) : {};
    } catch {
      return {};
    }
  });

  // Sync with Firestore whenever user signs in or changes
  useEffect(() => {
    if (!currentUser) return;

    // Listen to all course progress documents for the authenticated user
    const progressCollectionRef = collection(db, 'users', currentUser.uid, 'progress');
    const unsub = onSnapshot(progressCollectionRef, (snapshot) => {
      const loadedProgress: Record<string, CourseProgress> = {};
      snapshot.forEach((d) => {
        const item = d.data() as CourseProgress;
        loadedProgress[item.courseId] = item;
      });
      if (Object.keys(loadedProgress).length > 0) {
        setProgressMap((prev) => {
          const merged = { ...prev, ...loadedProgress };
          localStorage.setItem(LOCAL_STORAGE_PROGRESS_KEY, JSON.stringify(merged));
          return merged;
        });
      }
    }, (error) => {
      // Do not crash UI on permission or offline, fallback to local cache
      console.warn('Progress listener fallback:', error.message);
    });

    return () => unsub();
  }, [currentUser]);

  // Save to local cache
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_PROGRESS_KEY, JSON.stringify(progressMap));
      localStorage.setItem(LOCAL_STORAGE_RECENT_KEY, JSON.stringify(recentlyWatched));
      localStorage.setItem(LOCAL_STORAGE_QUIZ_KEY, JSON.stringify(quizAttempts));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }, [progressMap, recentlyWatched, quizAttempts]);

  // Calculate total lessons in a course
  const getTotalLessons = (courseId: string): number => {
    const course = COURSES_DATA.find((c) => c.id === courseId);
    if (!course) return 1;
    return course.chapters.reduce((acc, ch) => acc + ch.lessons.length, 0);
  };

  const isLessonCompleted = useCallback((courseId: string, lessonId: string): boolean => {
    const progress = progressMap[courseId];
    return !!progress?.completedLessonIds?.includes(lessonId);
  }, [progressMap]);

  const getCourseProgressPercent = useCallback((courseId: string): number => {
    const progress = progressMap[courseId];
    if (progress?.percentComplete !== undefined) return progress.percentComplete;
    const total = getTotalLessons(courseId);
    if (total === 0) return 0;
    const completedCount = progress?.completedLessonIds?.length || 0;
    return Math.min(100, Math.round((completedCount / total) * 100));
  }, [progressMap]);

  const getLastPlaybackPosition = useCallback((courseId: string, lessonId: string): number => {
    const progress = progressMap[courseId];
    if (progress?.lastWatchedLessonId === lessonId && progress.lastPlaybackPositionSeconds) {
      return progress.lastPlaybackPositionSeconds;
    }
    const recent = recentlyWatched.find((r) => r.lessonId === lessonId);
    return recent?.lastPositionSeconds || 0;
  }, [progressMap, recentlyWatched]);

  const markLessonComplete = async (courseId: string, lessonId: string) => {
    const currentList = progressMap[courseId]?.completedLessonIds || [];
    if (currentList.includes(lessonId)) return;

    const updatedList = [...currentList, lessonId];
    const totalLessons = getTotalLessons(courseId);
    const newPercent = Math.min(100, Math.round((updatedList.length / totalLessons) * 100));

    const updatedProgress: CourseProgress = {
      userId: currentUser?.uid || userProfile?.userId || 'guest_student',
      courseId,
      completedLessonIds: updatedList,
      lastWatchedLessonId: lessonId,
      lastPlaybackPositionSeconds: 0,
      percentComplete: newPercent,
      updatedAt: new Date().toISOString()
    };

    setProgressMap((prev) => ({
      ...prev,
      [courseId]: updatedProgress
    }));

    if (currentUser) {
      const docRef = doc(db, 'users', currentUser.uid, 'progress', courseId);
      try {
        await setDoc(docRef, updatedProgress, { merge: true });
      } catch (err) {
        console.warn('Firestore setDoc progress notice:', err);
      }
    }
  };

  const savePlaybackPosition = async (courseId: string, lessonId: string, seconds: number, totalSeconds: number) => {
    if (seconds < 2) return;

    // Find lesson metadata
    const course = COURSES_DATA.find((c) => c.id === courseId);
    let targetLesson: VideoLesson | undefined;
    if (course) {
      for (const ch of course.chapters) {
        const found = ch.lessons.find((l) => l.id === lessonId);
        if (found) {
          targetLesson = found;
          break;
        }
      }
    }

    const currentPercent = totalSeconds > 0 ? Math.round((seconds / totalSeconds) * 100) : 0;

    // Update recently watched list
    if (targetLesson && course) {
      const newItem: RecentlyWatchedItem = {
        courseId,
        courseTitle: course.title,
        subjectCode: course.subjectCode,
        lessonId,
        lessonTitle: targetLesson.title,
        thumbnail: targetLesson.thumbnail,
        durationFormatted: targetLesson.durationFormatted,
        lastPositionSeconds: Math.floor(seconds),
        totalDurationSeconds: Math.floor(totalSeconds),
        percent: currentPercent,
        watchedAt: new Date().toISOString()
      };

      setRecentlyWatched((prev) => {
        const filtered = prev.filter((item) => item.lessonId !== lessonId);
        return [newItem, ...filtered].slice(0, 10);
      });
    }

    // Auto mark completed if watched >= 90%
    if (currentPercent >= 90) {
      await markLessonComplete(courseId, lessonId);
    } else {
      // Update position in progress map
      const existing = progressMap[courseId] || {
        userId: currentUser?.uid || 'guest_student',
        courseId,
        completedLessonIds: [],
        percentComplete: 0,
        updatedAt: new Date().toISOString()
      };

      const updatedProgress: CourseProgress = {
        ...existing,
        lastWatchedLessonId: lessonId,
        lastPlaybackPositionSeconds: Math.floor(seconds),
        updatedAt: new Date().toISOString()
      };

      setProgressMap((prev) => ({
        ...prev,
        [courseId]: updatedProgress
      }));

      if (currentUser) {
        const docRef = doc(db, 'users', currentUser.uid, 'progress', courseId);
        try {
          await setDoc(docRef, updatedProgress, { merge: true });
        } catch (err) {
          console.warn('Firestore playback position notice:', err);
        }
      }
    }
  };

  const saveQuizResult = async (lessonId: string, courseId: string, score: number, totalQuestions: number) => {
    const passed = (score / totalQuestions) >= 0.6;
    const attempt: QuizAttempt = {
      userId: currentUser?.uid || userProfile?.userId || 'guest_student',
      lessonId,
      courseId,
      score,
      totalQuestions,
      passed,
      timestamp: new Date().toISOString()
    };

    setQuizAttempts((prev) => {
      const existing = prev[lessonId] || [];
      return {
        ...prev,
        [lessonId]: [attempt, ...existing]
      };
    });

    if (currentUser) {
      const attemptId = `attempt_${lessonId}_${Date.now()}`;
      const docRef = doc(db, 'users', currentUser.uid, 'quizAttempts', attemptId);
      try {
        await setDoc(docRef, attempt);
      } catch (err) {
        console.warn('Firestore quiz attempt notice:', err);
      }
    }

    // If passed quiz, mark lesson completed
    if (passed) {
      await markLessonComplete(courseId, lessonId);
    }
  };

  const isCourseEnrolled = useCallback((courseId: string): boolean => {
    if (!userProfile) {
      // Free courses are viewable by default
      const course = COURSES_DATA.find((c) => c.id === courseId);
      return !course?.isPremium;
    }
    if (userProfile.isPremium) return true;
    return userProfile.enrolledCourseIds?.includes(courseId) || false;
  }, [userProfile]);

  const enrollInCourse = async (courseId: string) => {
    if (!userProfile) return;
    const updated = Array.from(new Set([...(userProfile.enrolledCourseIds || []), courseId]));
    await updateStudentProfile({ enrolledCourseIds: updated });
  };

  return (
    <LearningContext.Provider value={{
      progressMap,
      recentlyWatched,
      quizAttempts,
      markLessonComplete,
      savePlaybackPosition,
      saveQuizResult,
      isLessonCompleted,
      getCourseProgressPercent,
      getLastPlaybackPosition,
      enrollInCourse,
      isCourseEnrolled
    }}>
      {children}
    </LearningContext.Provider>
  );
};

export const useLearning = () => {
  const context = useContext(LearningContext);
  if (!context) {
    throw new Error('useLearning must be used within a LearningProvider');
  }
  return context;
};
