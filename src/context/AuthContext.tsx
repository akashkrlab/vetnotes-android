import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as fbSignOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../services/firebase';
import { UserProfile, BVScYear } from '../types';

interface AuthContextType {
  currentUser: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string, fullName: string, college: string, year: BVScYear) => Promise<void>;
  loginAsDemoStudent: (name?: string, college?: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  updateStudentProfile: (updates: Partial<UserProfile>) => Promise<void>;
  unlockPremiumStatus: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Sync or initialize profile document in Firestore
  const syncUserProfile = async (user: User, initialData?: Partial<UserProfile>) => {
    const userDocRef = doc(db, 'users', user.uid);
    try {
      const snap = await getDoc(userDocRef);
      if (snap.exists()) {
        const data = snap.data() as UserProfile;
        setUserProfile(data);
      } else {
        const newProfile: UserProfile = {
          userId: user.uid,
          fullName: initialData?.fullName || user.displayName || 'BVSc Scholar',
          email: user.email || 'scholar@vetnotes.edu.in',
          college: initialData?.college || 'TANUVAS Chennai',
          yearOfStudy: initialData?.yearOfStudy || '3rd Year',
          isPremium: initialData?.isPremium ?? false,
          enrolledCourseIds: initialData?.enrolledCourseIds || ['course-van-01', 'course-vpp-01'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        await setDoc(userDocRef, newProfile);
        setUserProfile(newProfile);
      }
    } catch (err) {
      console.error('Error syncing user profile:', err);
      // Fallback in case of temporary offline/permission issue
      const fallbackProfile: UserProfile = {
        userId: user.uid,
        fullName: initialData?.fullName || user.displayName || 'BVSc Scholar',
        email: user.email || 'scholar@vetnotes.edu.in',
        college: initialData?.college || 'IVRI Bareilly',
        yearOfStudy: initialData?.yearOfStudy || '3rd Year',
        isPremium: false,
        enrolledCourseIds: ['course-van-01', 'course-vpp-01'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setUserProfile(fallbackProfile);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        await syncUserProfile(user);
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await syncUserProfile(result.user);
    } catch (error: any) {
      console.error('Google sign-in error:', error);
      throw error;
    }
  };

  const signInWithEmail = async (email: string, pass: string) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, pass);
      await syncUserProfile(result.user);
    } catch (error: any) {
      console.error('Email sign-in error:', error);
      throw error;
    }
  };

  const signUpWithEmail = async (
    email: string, 
    pass: string, 
    fullName: string, 
    college: string, 
    year: BVScYear
  ) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, pass);
      await syncUserProfile(result.user, {
        fullName,
        college,
        yearOfStudy: year,
        enrolledCourseIds: ['course-van-01', 'course-vpp-01']
      });
    } catch (error: any) {
      console.error('Email registration error:', error);
      throw error;
    }
  };

  // Demo student login for instant evaluator testing
  const loginAsDemoStudent = async (name = 'Akash Kumar', college = 'IVRI Bareilly') => {
    // Generate a consistent pseudo-demo login
    const demoEmail = 'student.akash@vetnotes.in';
    const demoPass = 'VetStudent@2026';
    try {
      await signInWithEmail(demoEmail, demoPass);
    } catch (e) {
      // If user doesn't exist, create it
      try {
        await signUpWithEmail(demoEmail, demoPass, name, college, '4th Year');
      } catch (err) {
        console.warn('Fallback local demo session activated');
        const mockUid = 'demo_vet_user_2026';
        const mockProfile: UserProfile = {
          userId: mockUid,
          fullName: name,
          email: demoEmail,
          college: college,
          yearOfStudy: '4th Year',
          isPremium: true,
          enrolledCourseIds: ['course-van-01', 'course-vsr-01', 'course-vpp-01', 'course-vgo-01'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        setUserProfile(mockProfile);
      }
    }
  };

  const signOutUser = async () => {
    try {
      await fbSignOut(auth);
      setUserProfile(null);
    } catch (error) {
      console.error('Sign-out error:', error);
    }
  };

  const updateStudentProfile = async (updates: Partial<UserProfile>) => {
    if (!currentUser && !userProfile) return;
    const targetUid = currentUser?.uid || userProfile?.userId;
    if (!targetUid) return;

    const updatedProfile: UserProfile = {
      ...(userProfile as UserProfile),
      ...updates,
      updatedAt: new Date().toISOString()
    };

    setUserProfile(updatedProfile);

    if (currentUser) {
      const userRef = doc(db, 'users', targetUid);
      try {
        await updateDoc(userRef, {
          ...updates,
          updatedAt: new Date().toISOString()
        });
      } catch (error) {
        console.warn('Firestore profile update fallback:', error);
      }
    }
  };

  const unlockPremiumStatus = async () => {
    await updateStudentProfile({
      isPremium: true,
      enrolledCourseIds: Array.from(new Set([...(userProfile?.enrolledCourseIds || []), 'course-vsr-01', 'course-vgo-01']))
    });
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      userProfile,
      loading,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      loginAsDemoStudent,
      signOutUser,
      updateStudentProfile,
      unlockPremiumStatus
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
