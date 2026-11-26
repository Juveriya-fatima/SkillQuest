import { AchievementDefinition } from '../types';

export const XP_REWARDS = {
  LESSON_COMPLETE: 25,
  QUIZ_PASS: 15,
  COURSE_COMPLETE_BONUS: 100,
  XP_PER_LEVEL: 500,
} as const;

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first_step',
    title: 'First Step',
    description: 'Complete your very first programming lesson on SkillQuest.',
    requirementLabel: '1 lesson completed',
    category: 'milestone',
  },
  {
    id: 'python_explorer',
    title: 'Python Explorer',
    description: 'Build strong fundamentals by completing 3 Python lessons.',
    requirementLabel: '3 Python lessons',
    category: 'python',
  },
  {
    id: 'java_explorer',
    title: 'Java Explorer',
    description: 'Master early Java syntax by completing 3 Java lessons.',
    requirementLabel: '3 Java lessons',
    category: 'java',
  },
  {
    id: 'quiz_master',
    title: 'Quiz Master',
    description: 'Demonstrate conceptual accuracy by passing 3 assessments.',
    requirementLabel: '3 quizzes passed',
    category: 'assessment',
  },
  {
    id: 'seven_day_streak',
    title: 'Seven-Day Streak',
    description: 'Stay consistent by learning for 7 consecutive days.',
    requirementLabel: '7-day streak',
    category: 'consistency',
  },
  {
    id: 'knowledge_seeker',
    title: 'Knowledge Seeker',
    description: 'Complete 10 lessons across Python and Java tracks.',
    requirementLabel: '10 lessons completed',
    category: 'milestone',
  },
  {
    id: 'learning_champion',
    title: 'Learning Champion',
    description: 'Complete every lesson in either the Python or Java curriculum.',
    requirementLabel: '1 full course completed',
    category: 'milestone',
  },
];

export function calculateLevel(totalXp: number): number {
  return Math.floor(Math.max(0, totalXp) / XP_REWARDS.XP_PER_LEVEL) + 1;
}

export function getLevelProgress(totalXp: number): {
  level: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
  percent: number;
} {
  const safeXp = Math.max(0, totalXp);
  const level = calculateLevel(safeXp);
  const xpIntoLevel = safeXp % XP_REWARDS.XP_PER_LEVEL;
  const xpForNextLevel = XP_REWARDS.XP_PER_LEVEL;
  const percent = Math.min(100, Math.round((xpIntoLevel / xpForNextLevel) * 100));
  return { level, xpIntoLevel, xpForNextLevel, percent };
}

export function getLocalDateKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getPreviousDateKey(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return getLocalDateKey(dt);
}

export function computeStreakUpdate(
  lastActiveDate: string,
  currentStreak: number,
  longestStreak: number,
  todayKey = getLocalDateKey()
): { currentStreak: number; longestStreak: number; lastActiveDate: string } {
  if (!lastActiveDate) {
    const nextCurrent = 1;
    return {
      currentStreak: nextCurrent,
      longestStreak: Math.max(longestStreak, nextCurrent),
      lastActiveDate: todayKey,
    };
  }
  if (lastActiveDate === todayKey) {
    const safeCurrent = Math.max(1, currentStreak);
    return {
      currentStreak: safeCurrent,
      longestStreak: Math.max(longestStreak, safeCurrent),
      lastActiveDate: todayKey,
    };
  }
  const yesterdayKey = getPreviousDateKey(todayKey);
  if (lastActiveDate === yesterdayKey) {
    const nextCurrent = currentStreak + 1;
    return {
      currentStreak: nextCurrent,
      longestStreak: Math.max(longestStreak, nextCurrent),
      lastActiveDate: todayKey,
    };
  }
  const resetCurrent = 1;
  return {
    currentStreak: resetCurrent,
    longestStreak: Math.max(longestStreak, resetCurrent),
    lastActiveDate: todayKey,
  };
}

export function evaluateUnlockedBadges(params: {
  alreadyUnlocked: string[];
  totalCompletedLessons: number;
  pythonCompletedCount: number;
  javaCompletedCount: number;
  passedQuizCount: number;
  longestStreak: number;
  pythonCourseCompleted: boolean;
  javaCourseCompleted: boolean;
}): AchievementDefinition[] {
  const existing = new Set(params.alreadyUnlocked);
  const newlyUnlocked: AchievementDefinition[] = [];

  const checks: Record<string, boolean> = {
    first_step: params.totalCompletedLessons >= 1,
    python_explorer: params.pythonCompletedCount >= 3,
    java_explorer: params.javaCompletedCount >= 3,
    quiz_master: params.passedQuizCount >= 3,
    seven_day_streak: params.longestStreak >= 7,
    knowledge_seeker: params.totalCompletedLessons >= 10,
    learning_champion: params.pythonCourseCompleted || params.javaCourseCompleted,
  };

  for (const badge of ACHIEVEMENTS) {
    if (!existing.has(badge.id) && checks[badge.id]) {
      newlyUnlocked.push(badge);
    }
  }

  return newlyUnlocked;
}

export function getLastSevenDateKeys(): { dateKey: string; label: string }[] {
  const days: { dateKey: string; label: string }[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push({
      dateKey: getLocalDateKey(d),
      label: d.toLocaleDateString('en-US', { weekday: 'short' }),
    });
  }
  return days;
}

export function getCurrentWeekMonToSunDateKeys(): {
  dateKey: string;
  label: string;
  isToday: boolean;
}[] {
  const today = new Date();
  const todayKey = getLocalDateKey(today);
  const dayOfWeek = today.getDay(); // 0 = Sun, 1 = Mon, ...
  const diffToMonday = (dayOfWeek + 6) % 7;

  const monday = new Date(today);
  monday.setDate(today.getDate() - diffToMonday);

  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return labels.map((label, idx) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + idx);
    const dateKey = getLocalDateKey(d);
    return {
      dateKey,
      label,
      isToday: dateKey === todayKey,
    };
  });
}

export function formatRelativeTime(date: Date | null): string {
  if (!date) return 'Recently';
  const diffMs = Date.now() - date.getTime();
  if (diffMs < 60_000) return 'Just now';
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 60) return `${mins} ${mins === 1 ? 'min' : 'mins'} ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

