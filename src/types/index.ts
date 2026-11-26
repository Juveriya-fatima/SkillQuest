export type CourseId = 'python' | 'java';
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export interface QuizQuestion {
  id: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonConcept {
  title: string;
  detail: string;
}

export interface LessonMistake {
  mistake: string;
  fix: string;
}

export interface Lesson {
  id: string;
  courseId: CourseId;
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  orderIndex: number;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  durationMinutes: number;
  objectives: string[];
  explanation: string[];
  concepts: LessonConcept[];
  syntax: string;
  codeExample: string;
  expectedOutput: string;
  realWorldApps: string[];
  commonMistakes: LessonMistake[];
  practiceExercise: {
    prompt: string;
    starterCode: string;
    solutionHint: string;
  };
  quiz: QuizQuestion[];
}

export interface CourseModule {
  id: string;
  courseId: CourseId;
  number: number;
  title: string;
  summary: string;
  lessons: Lesson[];
}

export interface CourseCatalog {
  id: CourseId;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  modules: CourseModule[];
  totalLessons: number;
}

export interface PracticeQuestion {
  id: string;
  courseId: CourseId;
  difficulty: DifficultyLevel;
  type: 'mcq' | 'coding';
  topic: string;
  prompt: string;
  codeSnippet?: string;
  options?: string[];
  correctIndex?: number;
  starterCode?: string;
  expectedOutputMatch?: string;
  sampleSolution?: string;
  explanation: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  bio: string;
  preferredTrack: 'python' | 'java' | 'both';
  totalXp: number;
  level: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  completedLessonIds: string[];
  passedQuizIds: string[];
  unlockedBadgeIds: string[];
  pythonCompletedCount: number;
  javaCompletedCount: number;
  lastLessonId: string;
  lastCourseId: 'python' | 'java' | 'none';
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface LessonProgressRecord {
  userId: string;
  lessonId: string;
  courseId: CourseId;
  moduleId: string;
  completed: boolean;
  xpAwarded: number;
  quizPassed: boolean;
  quizBestScore: number;
  quizXpAwarded: number;
  lastAccessedAt: Date | null;
  updatedAt: Date | null;
}

export interface QuizAttemptRecord {
  id: string;
  userId: string;
  topicId: string;
  courseId: CourseId;
  difficulty: DifficultyLevel;
  score: number;
  totalQuestions: number;
  percentage: number;
  passed: boolean;
  xpAwarded: number;
  createdAt: Date | null;
}

export interface DailyActivityRecord {
  userId: string;
  dateKey: string;
  xpEarned: number;
  lessonsCompleted: number;
  quizzesCompleted: number;
  updatedAt: Date | null;
}

export interface ActivityLogRecord {
  id: string;
  userId: string;
  type: 'lesson_completed' | 'quiz_passed' | 'badge_unlocked' | 'course_completed' | 'practice_completed';
  title: string;
  description: string;
  xpDelta: number;
  courseId: 'python' | 'java' | 'general';
  createdAt: Date | null;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  requirementLabel: string;
  category: 'milestone' | 'python' | 'java' | 'consistency' | 'assessment';
}

export interface AchievementRecord {
  userId: string;
  badgeId: string;
  title: string;
  description: string;
  unlockedAt: Date | null;
}

export interface RuntimeStatus {
  available: boolean;
  version?: string;
  reason?: string;
}

export interface RuntimeCapabilities {
  python: RuntimeStatus;
  java: RuntimeStatus;
}

export interface CodeExecutionResult {
  supported: boolean;
  stdout: string;
  stderr: string;
  exitCode: number | null;
  timedOut: boolean;
  executionTimeMs: number;
  reason?: string;
}

export interface WorkspacePreferences {
  editorFontSize: 13 | 14 | 15 | 16;
  dailyXpGoal: 25 | 50 | 100;
  showMotivationalToasts: boolean;
}

