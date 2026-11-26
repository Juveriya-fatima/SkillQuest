import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import { auth, testFirestoreConnection } from '../lib/firebase';
import {
  ensureUserProfile,
  subscribeAchievements,
  subscribeDailyActivities,
  subscribeLessonProgressMap,
  subscribeQuizAttempts,
  subscribeRecentActivities,
  subscribeUserProfile,
} from '../services/progressService';
import {
  AchievementRecord,
  ActivityLogRecord,
  DailyActivityRecord,
  LessonProgressRecord,
  QuizAttemptRecord,
  UserProfile,
} from '../types';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  firestoreOffline: boolean;
  profile: UserProfile | null;
  profileLoading: boolean;
  lessonProgress: Record<string, LessonProgressRecord>;
  dailyActivities: DailyActivityRecord[];
  recentActivities: ActivityLogRecord[];
  quizAttempts: QuizAttemptRecord[];
  achievements: AchievementRecord[];
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signupWithEmail: (
    name: string,
    email: string,
    password: string,
    preferredTrack: 'python' | 'java' | 'both'
  ) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  sendResetEmail: (email: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [firestoreOffline, setFirestoreOffline] = useState(false);

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [lessonProgress, setLessonProgress] = useState<Record<string, LessonProgressRecord>>({});
  const [dailyActivities, setDailyActivities] = useState<DailyActivityRecord[]>([]);
  const [recentActivities, setRecentActivities] = useState<ActivityLogRecord[]>([]);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttemptRecord[]>([]);
  const [achievements, setAchievements] = useState<AchievementRecord[]>([]);

  useEffect(() => {
    testFirestoreConnection().then((res) => {
      if (res.offline) setFirestoreOffline(true);
    });
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (!firebaseUser) {
        setProfile(null);
        setLessonProgress({});
        setDailyActivities([]);
        setRecentActivities([]);
        setQuizAttempts([]);
        setAchievements([]);
        setProfileLoading(false);
        return;
      }

      setProfileLoading(true);
      try {
        await ensureUserProfile(firebaseUser);
      } catch (err) {
        console.error('Failed to ensure profile:', err);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authReady || !user) return;

    const unsubProfile = subscribeUserProfile(user.uid, (p) => {
      setProfile(p);
      setProfileLoading(false);
    });
    const unsubLessons = subscribeLessonProgressMap(user.uid, setLessonProgress);
    const unsubDaily = subscribeDailyActivities(user.uid, setDailyActivities);
    const unsubActivities = subscribeRecentActivities(user.uid, setRecentActivities);
    const unsubQuizzes = subscribeQuizAttempts(user.uid, setQuizAttempts);
    const unsubAchievements = subscribeAchievements(user.uid, setAchievements);

    return () => {
      unsubProfile();
      unsubLessons();
      unsubDaily();
      unsubActivities();
      unsubQuizzes();
      unsubAchievements();
    };
  }, [authReady, user]);

  async function loginWithEmail(email: string, password: string) {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    await ensureUserProfile(cred.user);
  }

  async function signupWithEmail(
    name: string,
    email: string,
    password: string,
    preferredTrack: 'python' | 'java' | 'both'
  ) {
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await updateProfile(cred.user, { displayName: name.trim() });
    await ensureUserProfile(cred.user, name.trim(), preferredTrack);
  }

  async function loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    const cred = await signInWithPopup(auth, provider);
    await ensureUserProfile(cred.user);
  }

  async function sendResetEmail(email: string) {
    await sendPasswordResetEmail(auth, email.trim());
  }

  async function logout() {
    await signOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        firestoreOffline,
        profile,
        profileLoading,
        lessonProgress,
        dailyActivities,
        recentActivities,
        quizAttempts,
        achievements,
        loginWithEmail,
        signupWithEmail,
        loginWithGoogle,
        sendResetEmail,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
