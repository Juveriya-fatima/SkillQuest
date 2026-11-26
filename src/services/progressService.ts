import {
  collection,
  doc,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  calculateLevel,
  computeStreakUpdate,
  evaluateUnlockedBadges,
  getLocalDateKey,
  XP_REWARDS,
} from '../lib/gamification';
import {
  ActivityLogRecord,
  AchievementDefinition,
  AchievementRecord,
  CourseId,
  DailyActivityRecord,
  DifficultyLevel,
  Lesson,
  LessonProgressRecord,
  QuizAttemptRecord,
  UserProfile,
} from '../types';
import { javaLessons } from '../data/javaCourse';
import { pythonLessons } from '../data/pythonCourse';

function toDate(val: unknown): Date | null {
  if (!val) return null;
  if (val instanceof Timestamp) return val.toDate();
  if (val instanceof Date) return val;
  return null;
}

export function mapUserProfile(data: Record<string, unknown>, uid: string): UserProfile {
  return {
    uid: String(data.uid ?? uid),
    displayName: String(data.displayName ?? 'Student'),
    email: String(data.email ?? ''),
    bio: String(data.bio ?? ''),
    preferredTrack: (data.preferredTrack as UserProfile['preferredTrack']) || 'both',
    totalXp: Number(data.totalXp ?? 0),
    level: Number(data.level ?? 1),
    currentStreak: Number(data.currentStreak ?? 0),
    longestStreak: Number(data.longestStreak ?? 0),
    lastActiveDate: String(data.lastActiveDate ?? ''),
    completedLessonIds: Array.isArray(data.completedLessonIds)
      ? (data.completedLessonIds as string[])
      : [],
    passedQuizIds: Array.isArray(data.passedQuizIds) ? (data.passedQuizIds as string[]) : [],
    unlockedBadgeIds: Array.isArray(data.unlockedBadgeIds)
      ? (data.unlockedBadgeIds as string[])
      : [],
    pythonCompletedCount: Number(data.pythonCompletedCount ?? 0),
    javaCompletedCount: Number(data.javaCompletedCount ?? 0),
    lastLessonId: String(data.lastLessonId ?? ''),
    lastCourseId: (data.lastCourseId as UserProfile['lastCourseId']) || 'none',
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export async function ensureUserProfile(
  user: User,
  preferredName?: string,
  preferredTrack: 'python' | 'java' | 'both' = 'both'
): Promise<void> {
  const userPath = `users/${user.uid}`;
  const userRef = doc(db, 'users', user.uid);
  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(userRef);
      if (snap.exists()) return;

      const rawName = preferredName?.trim() || user.displayName?.trim() || user.email?.split('@')[0] || 'Student';
      const safeName = rawName.slice(0, 80);
      const safeEmail = (user.email || 'student@skillquest.local').slice(0, 160);

      tx.set(userRef, {
        uid: user.uid,
        displayName: safeName,
        email: safeEmail,
        bio: '',
        preferredTrack,
        totalXp: 0,
        level: 1,
        currentStreak: 0,
        longestStreak: 0,
        lastActiveDate: '',
        completedLessonIds: [],
        passedQuizIds: [],
        unlockedBadgeIds: [],
        pythonCompletedCount: 0,
        javaCompletedCount: 0,
        lastLessonId: '',
        lastCourseId: 'none',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, userPath);
  }
}

export async function updateUserProfileInfo(
  uid: string,
  updates: {
    displayName: string;
    bio: string;
    preferredTrack: 'python' | 'java' | 'both';
  }
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: updates.displayName.trim().slice(0, 80),
      bio: updates.bio.trim().slice(0, 240),
      preferredTrack: updates.preferredTrack,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function recordLessonAccess(uid: string, lesson: Lesson): Promise<void> {
  const userPath = `users/${uid}`;
  const progressPath = `users/${uid}/lessonProgress/${lesson.id}`;
  const userRef = doc(db, 'users', uid);
  const progressRef = doc(db, 'users', uid, 'lessonProgress', lesson.id);

  try {
    await runTransaction(db, async (tx) => {
      const [userSnap, progSnap] = await Promise.all([tx.get(userRef), tx.get(progressRef)]);
      if (!userSnap.exists()) return;

      tx.update(userRef, {
        lastLessonId: lesson.id,
        lastCourseId: lesson.courseId,
        updatedAt: serverTimestamp(),
      });

      if (!progSnap.exists()) {
        tx.set(progressRef, {
          userId: uid,
          lessonId: lesson.id,
          courseId: lesson.courseId,
          moduleId: lesson.moduleId,
          completed: false,
          xpAwarded: 0,
          quizPassed: false,
          quizBestScore: 0,
          quizXpAwarded: 0,
          lastAccessedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        const existing = progSnap.data();
        tx.update(progressRef, {
          completed: Boolean(existing.completed),
          xpAwarded: Number(existing.xpAwarded ?? 0),
          quizPassed: Boolean(existing.quizPassed),
          quizBestScore: Number(existing.quizBestScore ?? 0),
          quizXpAwarded: Number(existing.quizXpAwarded ?? 0),
          lastAccessedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${userPath} & ${progressPath}`);
  }
}

export interface RewardOutcome {
  xpGained: number;
  courseCompletedBonus: number;
  alreadyCompleted: boolean;
  newlyUnlockedBadges: AchievementDefinition[];
}

export async function completeLessonWithRewards(
  uid: string,
  lesson: Lesson
): Promise<RewardOutcome> {
  const todayKey = getLocalDateKey();
  const userRef = doc(db, 'users', uid);
  const lessonProgRef = doc(db, 'users', uid, 'lessonProgress', lesson.id);
  const courseProgRef = doc(db, 'users', uid, 'courseProgress', lesson.courseId);
  const dailyRef = doc(db, 'users', uid, 'dailyActivity', todayKey);

  const totalCourseLessons =
    lesson.courseId === 'python' ? pythonLessons.length : javaLessons.length;

  try {
    return await runTransaction(db, async (tx) => {
      const [userSnap, lessonSnap, courseSnap, dailySnap] = await Promise.all([
        tx.get(userRef),
        tx.get(lessonProgRef),
        tx.get(courseProgRef),
        tx.get(dailyRef),
      ]);

      if (!userSnap.exists()) {
        throw new Error('User profile does not exist.');
      }

      const userData = mapUserProfile(userSnap.data(), uid);
      const existingLesson = lessonSnap.exists() ? lessonSnap.data() : null;
      const existingCourse = courseSnap.exists() ? courseSnap.data() : null;
      const existingDaily = dailySnap.exists() ? dailySnap.data() : null;

      if (existingLesson?.completed) {
        return {
          xpGained: 0,
          courseCompletedBonus: 0,
          alreadyCompleted: true,
          newlyUnlockedBadges: [],
        };
      }

      const nextCompletedIds = userData.completedLessonIds.includes(lesson.id)
        ? userData.completedLessonIds
        : [...userData.completedLessonIds, lesson.id];

      const nextPythonCount =
        lesson.courseId === 'python'
          ? userData.pythonCompletedCount + (userData.completedLessonIds.includes(lesson.id) ? 0 : 1)
          : userData.pythonCompletedCount;
      const nextJavaCount =
        lesson.courseId === 'java'
          ? userData.javaCompletedCount + (userData.completedLessonIds.includes(lesson.id) ? 0 : 1)
          : userData.javaCompletedCount;

      const courseCompletedCount = lesson.courseId === 'python' ? nextPythonCount : nextJavaCount;
      const isCourseNowComplete = courseCompletedCount >= totalCourseLessons;
      const alreadyReceivedCourseBonus = Boolean(existingCourse?.completed);
      const courseBonus =
        isCourseNowComplete && !alreadyReceivedCourseBonus ? XP_REWARDS.COURSE_COMPLETE_BONUS : 0;

      const xpDelta = XP_REWARDS.LESSON_COMPLETE + courseBonus;
      const nextTotalXp = userData.totalXp + xpDelta;
      const nextLevel = calculateLevel(nextTotalXp);

      const streakUpdate = computeStreakUpdate(
        userData.lastActiveDate,
        userData.currentStreak,
        userData.longestStreak,
        todayKey
      );

      const pythonDone =
        lesson.courseId === 'python'
          ? isCourseNowComplete
          : userData.pythonCompletedCount >= pythonLessons.length;
      const javaDone =
        lesson.courseId === 'java'
          ? isCourseNowComplete
          : userData.javaCompletedCount >= javaLessons.length;

      const newlyUnlocked = evaluateUnlockedBadges({
        alreadyUnlocked: userData.unlockedBadgeIds,
        totalCompletedLessons: nextCompletedIds.length,
        pythonCompletedCount: nextPythonCount,
        javaCompletedCount: nextJavaCount,
        passedQuizCount: userData.passedQuizIds.length,
        longestStreak: streakUpdate.longestStreak,
        pythonCourseCompleted: pythonDone,
        javaCourseCompleted: javaDone,
      });

      const nextBadgeIds = [
        ...userData.unlockedBadgeIds,
        ...newlyUnlocked.map((b) => b.id),
      ];

      // 1. Update User Profile
      tx.update(userRef, {
        totalXp: nextTotalXp,
        level: nextLevel,
        currentStreak: streakUpdate.currentStreak,
        longestStreak: streakUpdate.longestStreak,
        lastActiveDate: streakUpdate.lastActiveDate,
        completedLessonIds: nextCompletedIds,
        passedQuizIds: userData.passedQuizIds,
        unlockedBadgeIds: nextBadgeIds,
        pythonCompletedCount: nextPythonCount,
        javaCompletedCount: nextJavaCount,
        lastLessonId: lesson.id,
        lastCourseId: lesson.courseId,
        updatedAt: serverTimestamp(),
      });

      // 2. Write Lesson Progress
      if (!lessonSnap.exists()) {
        tx.set(lessonProgRef, {
          userId: uid,
          lessonId: lesson.id,
          courseId: lesson.courseId,
          moduleId: lesson.moduleId,
          completed: true,
          xpAwarded: XP_REWARDS.LESSON_COMPLETE,
          quizPassed: false,
          quizBestScore: 0,
          quizXpAwarded: 0,
          lastAccessedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.update(lessonProgRef, {
          completed: true,
          xpAwarded: XP_REWARDS.LESSON_COMPLETE,
          quizPassed: Boolean(existingLesson?.quizPassed),
          quizBestScore: Number(existingLesson?.quizBestScore ?? 0),
          quizXpAwarded: Number(existingLesson?.quizXpAwarded ?? 0),
          lastAccessedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      // 3. Write Course Progress
      if (!courseSnap.exists()) {
        tx.set(courseProgRef, {
          userId: uid,
          courseId: lesson.courseId,
          completedLessons: courseCompletedCount,
          totalLessons: totalCourseLessons,
          bonusXpAwarded: courseBonus,
          completed: isCourseNowComplete,
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.update(courseProgRef, {
          completedLessons: courseCompletedCount,
          totalLessons: totalCourseLessons,
          bonusXpAwarded: alreadyReceivedCourseBonus
            ? Number(existingCourse?.bonusXpAwarded ?? 0)
            : courseBonus,
          completed: isCourseNowComplete || alreadyReceivedCourseBonus,
          updatedAt: serverTimestamp(),
        });
      }

      // 4. Write Daily Activity
      if (!dailySnap.exists()) {
        tx.set(dailyRef, {
          userId: uid,
          dateKey: todayKey,
          xpEarned: xpDelta,
          lessonsCompleted: 1,
          quizzesCompleted: 0,
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.update(dailyRef, {
          xpEarned: Number(existingDaily?.xpEarned ?? 0) + xpDelta,
          lessonsCompleted: Number(existingDaily?.lessonsCompleted ?? 0) + 1,
          quizzesCompleted: Number(existingDaily?.quizzesCompleted ?? 0),
          updatedAt: serverTimestamp(),
        });
      }

      // 5. Log Activity
      const actRef = doc(collection(db, 'users', uid, 'activities'));
      tx.set(actRef, {
        userId: uid,
        type: 'lesson_completed',
        title: `Completed: ${lesson.title}`,
        description: `${lesson.courseId === 'python' ? 'Python' : 'Java'} · Module ${lesson.moduleNumber}`,
        xpDelta: XP_REWARDS.LESSON_COMPLETE,
        courseId: lesson.courseId,
        createdAt: serverTimestamp(),
      });

      if (courseBonus > 0) {
        const courseActRef = doc(collection(db, 'users', uid, 'activities'));
        tx.set(courseActRef, {
          userId: uid,
          type: 'course_completed',
          title: `Completed ${lesson.courseId === 'python' ? 'Python' : 'Java'} Track`,
          description: 'Completed every module and earned the track mastery bonus.',
          xpDelta: courseBonus,
          courseId: lesson.courseId,
          createdAt: serverTimestamp(),
        });
      }

      // 6. Persist Unlocked Achievements
      for (const badge of newlyUnlocked) {
        const badgeRef = doc(db, 'users', uid, 'achievements', badge.id);
        tx.set(badgeRef, {
          userId: uid,
          badgeId: badge.id,
          title: badge.title,
          description: badge.description,
          unlockedAt: serverTimestamp(),
        });

        const badgeActRef = doc(collection(db, 'users', uid, 'activities'));
        tx.set(badgeActRef, {
          userId: uid,
          type: 'badge_unlocked',
          title: `Unlocked Badge: ${badge.title}`,
          description: badge.description,
          xpDelta: 0,
          courseId: 'general',
          createdAt: serverTimestamp(),
        });
      }

      return {
        xpGained: xpDelta,
        courseCompletedBonus: courseBonus,
        alreadyCompleted: false,
        newlyUnlockedBadges: newlyUnlocked,
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${uid}/lessonProgress/${lesson.id}`);
  }
}

export async function submitQuizWithRewards(params: {
  uid: string;
  topicId: string;
  courseId: CourseId;
  moduleId?: string;
  title: string;
  difficulty: DifficultyLevel;
  score: number;
  totalQuestions: number;
  isLessonQuiz: boolean;
}): Promise<{
  passed: boolean;
  percentage: number;
  xpGained: number;
  alreadyRewarded: boolean;
  newlyUnlockedBadges: AchievementDefinition[];
}> {
  const { uid, topicId, courseId, moduleId, title, difficulty, score, totalQuestions, isLessonQuiz } =
    params;
  const percentage = Math.round((score / Math.max(1, totalQuestions)) * 100);
  const passed = percentage >= 66;
  const todayKey = getLocalDateKey();

  const userRef = doc(db, 'users', uid);
  const dailyRef = doc(db, 'users', uid, 'dailyActivity', todayKey);
  const lessonProgRef = isLessonQuiz ? doc(db, 'users', uid, 'lessonProgress', topicId) : null;
  const attemptRef = doc(collection(db, 'users', uid, 'quizAttempts'));

  try {
    return await runTransaction(db, async (tx) => {
      const userSnap = await tx.get(userRef);
      const dailySnap = await tx.get(dailyRef);
      const lessonSnap = lessonProgRef ? await tx.get(lessonProgRef) : null;

      if (!userSnap.exists()) {
        throw new Error('User profile does not exist.');
      }

      const userData = mapUserProfile(userSnap.data(), uid);
      const existingDaily = dailySnap.exists() ? dailySnap.data() : null;
      const existingLesson = lessonSnap?.exists() ? lessonSnap.data() : null;

      const alreadyPassedTopic = userData.passedQuizIds.includes(topicId);
      const xpDelta = passed && !alreadyPassedTopic ? XP_REWARDS.QUIZ_PASS : 0;

      const nextPassedQuizIds =
        passed && !alreadyPassedTopic
          ? [...userData.passedQuizIds, topicId]
          : userData.passedQuizIds;

      const nextTotalXp = userData.totalXp + xpDelta;
      const nextLevel = calculateLevel(nextTotalXp);

      const streakUpdate = computeStreakUpdate(
        userData.lastActiveDate,
        userData.currentStreak,
        userData.longestStreak,
        todayKey
      );

      const newlyUnlocked = evaluateUnlockedBadges({
        alreadyUnlocked: userData.unlockedBadgeIds,
        totalCompletedLessons: userData.completedLessonIds.length,
        pythonCompletedCount: userData.pythonCompletedCount,
        javaCompletedCount: userData.javaCompletedCount,
        passedQuizCount: nextPassedQuizIds.length,
        longestStreak: streakUpdate.longestStreak,
        pythonCourseCompleted: userData.pythonCompletedCount >= pythonLessons.length,
        javaCourseCompleted: userData.javaCompletedCount >= javaLessons.length,
      });

      const nextBadgeIds = [
        ...userData.unlockedBadgeIds,
        ...newlyUnlocked.map((b) => b.id),
      ];

      // 1. User profile update
      tx.update(userRef, {
        totalXp: nextTotalXp,
        level: nextLevel,
        currentStreak: streakUpdate.currentStreak,
        longestStreak: streakUpdate.longestStreak,
        lastActiveDate: streakUpdate.lastActiveDate,
        completedLessonIds: userData.completedLessonIds,
        passedQuizIds: nextPassedQuizIds,
        unlockedBadgeIds: nextBadgeIds,
        pythonCompletedCount: userData.pythonCompletedCount,
        javaCompletedCount: userData.javaCompletedCount,
        lastLessonId: userData.lastLessonId,
        lastCourseId: userData.lastCourseId,
        updatedAt: serverTimestamp(),
      });

      // 2. Lesson progress quiz state if lesson quiz
      if (lessonProgRef) {
        const bestScore = Math.max(Number(existingLesson?.quizBestScore ?? 0), percentage);
        const nowPassed = Boolean(existingLesson?.quizPassed) || passed;
        const quizXp = Boolean(existingLesson?.quizPassed)
          ? Number(existingLesson?.quizXpAwarded ?? 0)
          : passed
          ? XP_REWARDS.QUIZ_PASS
          : 0;

        if (!lessonSnap?.exists()) {
          tx.set(lessonProgRef, {
            userId: uid,
            lessonId: topicId,
            courseId,
            moduleId: moduleId || `${courseId}_mod`,
            completed: false,
            xpAwarded: 0,
            quizPassed: nowPassed,
            quizBestScore: bestScore,
            quizXpAwarded: quizXp,
            lastAccessedAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          tx.update(lessonProgRef, {
            completed: Boolean(existingLesson?.completed),
            xpAwarded: Number(existingLesson?.xpAwarded ?? 0),
            quizPassed: nowPassed,
            quizBestScore: bestScore,
            quizXpAwarded: quizXp,
            lastAccessedAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      }

      // 3. Immutable QuizAttempt record
      tx.set(attemptRef, {
        userId: uid,
        topicId,
        courseId,
        difficulty,
        score,
        totalQuestions,
        percentage,
        passed,
        xpAwarded: xpDelta,
        createdAt: serverTimestamp(),
      });

      // 4. Daily activity
      if (!dailySnap.exists()) {
        tx.set(dailyRef, {
          userId: uid,
          dateKey: todayKey,
          xpEarned: xpDelta,
          lessonsCompleted: 0,
          quizzesCompleted: 1,
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.update(dailyRef, {
          xpEarned: Number(existingDaily?.xpEarned ?? 0) + xpDelta,
          lessonsCompleted: Number(existingDaily?.lessonsCompleted ?? 0),
          quizzesCompleted: Number(existingDaily?.quizzesCompleted ?? 0) + 1,
          updatedAt: serverTimestamp(),
        });
      }

      // 5. Activity log
      const actRef = doc(collection(db, 'users', uid, 'activities'));
      tx.set(actRef, {
        userId: uid,
        type: isLessonQuiz ? 'quiz_passed' : 'practice_completed',
        title: `${passed ? 'Passed' : 'Attempted'}: ${title}`,
        description: `Score ${score}/${totalQuestions} (${percentage}%)`,
        xpDelta,
        courseId,
        createdAt: serverTimestamp(),
      });

      // 6. Newly unlocked badges
      for (const badge of newlyUnlocked) {
        const badgeRef = doc(db, 'users', uid, 'achievements', badge.id);
        tx.set(badgeRef, {
          userId: uid,
          badgeId: badge.id,
          title: badge.title,
          description: badge.description,
          unlockedAt: serverTimestamp(),
        });

        const badgeActRef = doc(collection(db, 'users', uid, 'activities'));
        tx.set(badgeActRef, {
          userId: uid,
          type: 'badge_unlocked',
          title: `Unlocked Badge: ${badge.title}`,
          description: badge.description,
          xpDelta: 0,
          courseId: 'general',
          createdAt: serverTimestamp(),
        });
      }

      return {
        passed,
        percentage,
        xpGained: xpDelta,
        alreadyRewarded: passed && alreadyPassedTopic,
        newlyUnlockedBadges: newlyUnlocked,
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${uid}/quizAttempts`);
  }
}

export function subscribeUserProfile(
  uid: string,
  onData: (profile: UserProfile | null) => void
): () => void {
  const path = `users/${uid}`;
  return onSnapshot(
    doc(db, 'users', uid),
    (snap) => {
      if (!snap.exists()) {
        onData(null);
      } else {
        onData(mapUserProfile(snap.data(), uid));
      }
    },
    (err) => handleFirestoreError(err, OperationType.GET, path)
  );
}

export function subscribeLessonProgressMap(
  uid: string,
  onData: (map: Record<string, LessonProgressRecord>) => void
): () => void {
  const path = `users/${uid}/lessonProgress`;
  return onSnapshot(
    query(collection(db, 'users', uid, 'lessonProgress'), where('userId', '==', uid)),
    (snap) => {
      const next: Record<string, LessonProgressRecord> = {};
      snap.forEach((d) => {
        const data = d.data();
        next[d.id] = {
          userId: String(data.userId),
          lessonId: String(data.lessonId),
          courseId: data.courseId as CourseId,
          moduleId: String(data.moduleId),
          completed: Boolean(data.completed),
          xpAwarded: Number(data.xpAwarded ?? 0),
          quizPassed: Boolean(data.quizPassed),
          quizBestScore: Number(data.quizBestScore ?? 0),
          quizXpAwarded: Number(data.quizXpAwarded ?? 0),
          lastAccessedAt: toDate(data.lastAccessedAt),
          updatedAt: toDate(data.updatedAt),
        };
      });
      onData(next);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, path)
  );
}

export function subscribeDailyActivities(
  uid: string,
  onData: (items: DailyActivityRecord[]) => void
): () => void {
  const path = `users/${uid}/dailyActivity`;
  return onSnapshot(
    query(collection(db, 'users', uid, 'dailyActivity'), where('userId', '==', uid)),
    (snap) => {
      const items: DailyActivityRecord[] = snap.docs
        .map((d) => {
          const data = d.data();
          return {
            userId: String(data.userId),
            dateKey: String(data.dateKey),
            xpEarned: Number(data.xpEarned ?? 0),
            lessonsCompleted: Number(data.lessonsCompleted ?? 0),
            quizzesCompleted: Number(data.quizzesCompleted ?? 0),
            updatedAt: toDate(data.updatedAt),
          };
        })
        .sort((a, b) => b.dateKey.localeCompare(a.dateKey))
        .slice(0, 14);
      onData(items);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, path)
  );
}

export function subscribeRecentActivities(
  uid: string,
  onData: (items: ActivityLogRecord[]) => void
): () => void {
  const path = `users/${uid}/activities`;
  return onSnapshot(
    query(collection(db, 'users', uid, 'activities'), where('userId', '==', uid)),
    (snap) => {
      const items: ActivityLogRecord[] = snap.docs
        .map((d) => {
          const data = d.data();
          return {
            id: d.id,
            userId: String(data.userId),
            type: data.type as ActivityLogRecord['type'],
            title: String(data.title),
            description: String(data.description ?? ''),
            xpDelta: Number(data.xpDelta ?? 0),
            courseId: (data.courseId as ActivityLogRecord['courseId']) || 'general',
            createdAt: toDate(data.createdAt),
          };
        })
        .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0))
        .slice(0, 20);
      onData(items);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, path)
  );
}

export function subscribeQuizAttempts(
  uid: string,
  onData: (items: QuizAttemptRecord[]) => void
): () => void {
  const path = `users/${uid}/quizAttempts`;
  return onSnapshot(
    query(collection(db, 'users', uid, 'quizAttempts'), where('userId', '==', uid)),
    (snap) => {
      const items: QuizAttemptRecord[] = snap.docs
        .map((d) => {
          const data = d.data();
          return {
            id: d.id,
            userId: String(data.userId),
            topicId: String(data.topicId),
            courseId: data.courseId as CourseId,
            difficulty: data.difficulty as DifficultyLevel,
            score: Number(data.score ?? 0),
            totalQuestions: Number(data.totalQuestions ?? 1),
            percentage: Number(data.percentage ?? 0),
            passed: Boolean(data.passed),
            xpAwarded: Number(data.xpAwarded ?? 0),
            createdAt: toDate(data.createdAt),
          };
        })
        .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0))
        .slice(0, 25);
      onData(items);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, path)
  );
}

export function subscribeAchievements(
  uid: string,
  onData: (items: AchievementRecord[]) => void
): () => void {
  const path = `users/${uid}/achievements`;
  return onSnapshot(
    query(collection(db, 'users', uid, 'achievements'), where('userId', '==', uid)),
    (snap) => {
      const items: AchievementRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          userId: String(data.userId),
          badgeId: String(data.badgeId),
          title: String(data.title),
          description: String(data.description ?? ''),
          unlockedAt: toDate(data.unlockedAt),
        };
      });
      onData(items);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, path)
  );
}

export async function ensureCourseProgressBaseline(uid: string): Promise<void> {
  // Helper left unused unless explicit backfill needed; keep clean
  await setDoc(
    doc(db, 'users', uid),
    { updatedAt: serverTimestamp() },
    { merge: true }
  );
}
