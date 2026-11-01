export type BVScYear = '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | '5th & Internship';

export interface Subject {
  id: string;
  name: string;
  code: string; // e.g. VAN-111, VPP-211
  year: BVScYear;
  icon: string;
  color: string;
  courseCount: number;
  description: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  referenceBook?: string; // e.g. Sisson and Grossman's Anatomy, Dukes' Physiology
}

export interface PDFNote {
  id: string;
  title: string;
  pages: number;
  fileSize: string;
  highYieldBullets: string[];
  clinicalPearls?: string[];
  anatomicalDiagramDescription?: string;
  downloadFilename: string;
}

export interface VideoLesson {
  id: string;
  title: string;
  durationMinutes: number;
  durationFormatted: string; // e.g. "18:45"
  videoUrl: string; // External streaming URL (MP4 / HLS)
  thumbnail: string;
  description: string;
  isFreePreview: boolean;
  notes?: PDFNote;
  quiz?: QuizQuestion[];
  keyTopics: string[];
}

export interface Chapter {
  id: string;
  title: string;
  lessonCount: number;
  totalDurationMinutes: number;
  lessons: VideoLesson[];
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  subjectId: string;
  subjectName: string;
  subjectCode: string;
  year: BVScYear;
  instructorName: string;
  instructorTitle: string; // e.g., "Dr. Ramesh Sundaram, MVSc (Surgery), Ph.D., TANUVAS"
  instructorAvatar: string;
  rating: number;
  reviewCount: number;
  studentsEnrolled: number;
  thumbnail: string;
  isPremium: boolean;
  priceINR: number; // e.g. 499, 799
  originalPriceINR?: number;
  description: string;
  whatYouWillLearn: string[];
  requirements: string[];
  chapters: Chapter[];
  isFeatured?: boolean;
  certificateOffered: boolean;
}

export interface UserProfile {
  userId: string;
  fullName: string;
  email: string;
  college?: string;
  yearOfStudy?: BVScYear;
  isPremium: boolean;
  enrolledCourseIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CourseProgress {
  userId: string;
  courseId: string;
  completedLessonIds: string[];
  lastWatchedLessonId?: string;
  lastPlaybackPositionSeconds?: number;
  percentComplete: number;
  updatedAt: string;
}

export interface QuizAttempt {
  id?: string;
  userId: string;
  lessonId: string;
  courseId?: string;
  score: number;
  totalQuestions: number;
  passed: boolean;
  timestamp: string;
}
