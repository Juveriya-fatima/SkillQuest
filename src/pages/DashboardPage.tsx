import { useMemo } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  Flame,
  Play,
  Star,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AnimatedCounter, ProgressBar } from '../components/AnimatedCounter';
import {
  AchievementShieldEmblem,
  JavaEmblem,
  PythonEmblem,
  TrophyVisual,
  WelcomeDeveloperIllustration,
} from '../components/SkillQuestVisuals';
import { useAuth } from '../context/AuthContext';
import { ALL_LESSONS, resolveContinueLearningLesson } from '../data/courses';
import { javaLessons } from '../data/javaCourse';
import { pythonLessons } from '../data/pythonCourse';
import {
  ACHIEVEMENTS,
  formatRelativeTime,
  getCurrentWeekMonToSunDateKeys,
  getLevelProgress,
  getLocalDateKey,
} from '../lib/gamification';
import { CourseId } from '../types';

interface DashboardPageProps {
  onOpenCourse: (courseId: CourseId) => void;
  onOpenCourses: () => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenAchievements: () => void;
  onOpenProfile: () => void;
}

export function DashboardPage({
  onOpenCourse,
  onOpenCourses,
  onOpenLesson,
  onOpenAchievements,
  onOpenProfile,
}: DashboardPageProps) {
  const { profile, lessonProgress, dailyActivities, recentActivities, profileLoading } = useAuth();

  const totalXp = profile?.totalXp ?? 0;
  const { level, xpIntoLevel, xpForNextLevel, percent: levelPercent } = getLevelProgress(totalXp);
  const completedCount = profile?.completedLessonIds.length ?? 0;
  const totalLessonCount = ALL_LESSONS.length;
  const overallProgressPercent =
    totalLessonCount > 0 ? Math.round((completedCount / totalLessonCount) * 100) : 0;

  const currentStreak = profile?.currentStreak ?? 0;
  const firstName = useMemo(() => {
    const full = (profile?.displayName || 'Student').trim();
    return full.split(/\s+/)[0] || 'Student';
  }, [profile?.displayName]);

  const motivationMessage = useMemo(() => {
    if (completedCount === 0) {
      return 'Start your first Python or Java lesson today and earn +25 XP.';
    }
    if (currentStreak >= 3) {
      return 'Keep coding, keep learning, and reach new heights!';
    }
    return `You have completed ${completedCount} of ${totalLessonCount} lessons. Keep the momentum going!`;
  }, [completedCount, totalLessonCount, currentStreak]);

  // Actual last incomplete lesson
  const resumeInfo = useMemo(
    () => resolveContinueLearningLesson(profile, lessonProgress),
    [profile, lessonProgress]
  );
  const resumeLesson = resumeInfo.lesson;

  const pythonDone = profile?.pythonCompletedCount ?? 0;
  const javaDone = profile?.javaCompletedCount ?? 0;
  const pythonPct = Math.round((pythonDone / pythonLessons.length) * 100);
  const javaPct = Math.round((javaDone / javaLessons.length) * 100);
  const resumeCoursePct = resumeLesson.courseId === 'python' ? pythonPct : javaPct;

  // Monday to Sunday real Firestore data
  const weeklyChartData = useMemo(() => {
    const days = getCurrentWeekMonToSunDateKeys();
    const byDate = new Map(dailyActivities.map((d) => [d.dateKey, d]));
    return days.map((d) => {
      const rec = byDate.get(d.dateKey);
      return {
        day: d.label,
        dateKey: d.dateKey,
        xp: rec?.xpEarned ?? 0,
        isToday: d.isToday,
      };
    });
  }, [dailyActivities]);

  const weeklyXpSum = weeklyChartData.reduce((acc, row) => acc + row.xp, 0);
  const todayXp = useMemo(() => {
    const todayKey = getLocalDateKey();
    return dailyActivities.find((d) => d.dateKey === todayKey)?.xpEarned ?? 0;
  }, [dailyActivities]);

  const unlockedSet = new Set(profile?.unlockedBadgeIds ?? []);
  const previewBadges = useMemo(() => {
    const unlocked = ACHIEVEMENTS.filter((b) => unlockedSet.has(b.id));
    const locked = ACHIEVEMENTS.filter((b) => !unlockedSet.has(b.id));
    return [...unlocked.slice(0, 3), ...locked].slice(0, 4);
  }, [profile?.unlockedBadgeIds]);

  const xpRemaining = xpForNextLevel - xpIntoLevel;

  // Circular SVG ring math
  const ringRadius = 21;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringStrokeDashoffset =
    ringCircumference - (overallProgressPercent / 100) * ringCircumference;

  if (profileLoading && !profile) {
    return (
      <div className="space-y-5 animate-pulse">
        <div className="h-44 bg-white border border-[#EAECEF] rounded-2xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-24 bg-white border border-[#EAECEF] rounded-2xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 bg-white border border-[#EAECEF] rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-slide-up">
      {/* 1. Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#EEF2FF] via-[#EAE8FF] to-[#DFDBFF] border border-indigo-100/90 px-6 sm:px-8 py-6 sm:py-7 shadow-xs">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h1 className="font-display text-2xl sm:text-[32px] font-extrabold text-[#1E1B4B] tracking-tight leading-tight [text-wrap:balance]">
              Welcome back, <span className="text-[#5B21B6]">{firstName}!</span>{' '}
              <span aria-hidden="true">👋</span>
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2 leading-relaxed">
              {motivationMessage}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenLesson(resumeLesson.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-sm font-semibold rounded-xl shadow-sm shadow-indigo-950/15 transition-all whitespace-nowrap"
              >
                <span>
                  {resumeInfo.allCompleted ? 'Review Course' : 'Continue Learning'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Floating Streak Pill + Developer Illustration */}
          <div className="flex items-center gap-4 lg:gap-6 shrink-0">
            <div className="bg-white/95 backdrop-blur-xs border border-white rounded-2xl px-4 py-2.5 shadow-sm shadow-indigo-950/5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
                <Flame className="w-5 h-5 fill-orange-500/20" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#1E1B4B] tabular-nums leading-tight">
                  {currentStreak} Day Streak
                </p>
                <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                  {currentStreak > 0 ? "You're on fire!" : 'Start your streak today'}
                </p>
              </div>
            </div>

            <div className="hidden md:block w-56 h-32 shrink-0 -my-4 -mr-2">
              <WelcomeDeveloperIllustration className="w-full h-full" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 5 Statistics Cards Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: Total XP */}
        <div className="bg-white border border-[#EAECEF] rounded-2xl px-4 py-4 shadow-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 shrink-0">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-xl font-extrabold text-[#1E1B4B] leading-tight">
                <AnimatedCounter value={totalXp} />
              </p>
              <p className="text-xs text-slate-500 mt-0.5">Total XP</p>
            </div>
          </div>
          {todayXp > 0 ? (
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold tabular-nums shrink-0">
              ↑ +{todayXp}
            </span>
          ) : weeklyXpSum > 0 ? (
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold tabular-nums shrink-0">
              +{weeklyXpSum} wk
            </span>
          ) : null}
        </div>

        {/* Card 2: Current Level */}
        <div className="bg-white border border-[#EAECEF] rounded-2xl px-4 py-4 shadow-xs flex flex-col justify-between gap-2.5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#EDE9FE] flex items-center justify-center text-[#5B21B6] shrink-0">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display text-xl font-extrabold text-[#1E1B4B] leading-tight tabular-nums">
                Level {level}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">Current Level</p>
            </div>
          </div>
          <ProgressBar percent={levelPercent} colorClass="bg-[#5B21B6]" heightClass="h-1.5" />
        </div>

        {/* Card 3: Learning Streak */}
        <div className="bg-white border border-[#EAECEF] rounded-2xl px-4 py-4 shadow-xs flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
            <Flame className="w-5 h-5 fill-orange-400/30" />
          </div>
          <div>
            <p className="font-display text-xl font-extrabold text-[#1E1B4B] leading-tight tabular-nums">
              <AnimatedCounter value={currentStreak} suffix={currentStreak === 1 ? ' Day' : ' Days'} />
            </p>
            <p className="text-xs text-slate-500 mt-0.5">Learning Streak</p>
          </div>
        </div>

        {/* Card 4: Completed Lessons */}
        <div className="bg-white border border-[#EAECEF] rounded-2xl px-4 py-4 shadow-xs flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="font-display text-xl font-extrabold text-[#1E1B4B] leading-tight tabular-nums">
              <AnimatedCounter value={completedCount} />
              <span className="text-xs font-medium text-slate-400 ml-1">/ {totalLessonCount}</span>
            </p>
            <p className="text-xs text-slate-500 mt-0.5">Completed Lessons</p>
          </div>
        </div>

        {/* Card 5: Course Progress Ring */}
        <div className="bg-white border border-[#EAECEF] rounded-2xl px-4 py-4 shadow-xs flex items-center gap-3">
          <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
            <svg className="w-12 h-12 -rotate-90" viewBox="0 0 52 52" aria-hidden="true">
              <circle
                cx="26"
                cy="26"
                r={ringRadius}
                fill="none"
                stroke="#E0E7FF"
                strokeWidth="4.5"
              />
              <circle
                cx="26"
                cy="26"
                r={ringRadius}
                fill="none"
                stroke="#5B21B6"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringStrokeDashoffset}
                className="transition-all duration-500 ease-out"
              />
            </svg>
            <span className="absolute text-[11px] font-bold text-[#1E1B4B] tabular-nums">
              {overallProgressPercent}%
            </span>
          </div>
          <div>
            <p className="font-display text-xl font-extrabold text-[#1E1B4B] leading-tight tabular-nums">
              {overallProgressPercent}%
            </p>
            <p className="text-xs text-slate-500 mt-0.5">Course Progress</p>
          </div>
        </div>
      </section>

      {/* 3. Middle 3-Column Row: Continue Learning | My Courses | Weekly Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Continue Learning */}
        <div className="lg:col-span-4 bg-white border border-[#EAECEF] rounded-2xl p-5 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-[17px] font-bold text-[#1E1B4B]">Continue Learning</h2>
            <button
              type="button"
              onClick={onOpenCourses}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B21B6] hover:text-[#4C1D95] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1 rounded-2xl bg-gradient-to-br from-[#F5F3FF] via-[#EEF2FF] to-[#E8E5FF] border border-indigo-100/70 p-4 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-white/90 border border-indigo-100 flex items-center justify-center shrink-0 shadow-xs">
                {resumeLesson.courseId === 'python' ? (
                  <PythonEmblem className="w-10 h-10" />
                ) : (
                  <JavaEmblem className="w-10 h-10" />
                )}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-[#1E1B4B] leading-snug">
                  {resumeLesson.courseId === 'python' ? 'Python Programming' : 'Java Programming'}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5 truncate">
                  Module {resumeLesson.moduleNumber}: {resumeLesson.moduleTitle}
                </p>
                <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#1E1B4B]">
                  <span className="w-4 h-4 rounded-full bg-[#5B21B6] text-white inline-flex items-center justify-center shrink-0">
                    <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                  </span>
                  <span className="truncate">Lesson: {resumeLesson.title}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <ProgressBar
                    percent={resumeCoursePct}
                    colorClass="bg-[#5B21B6]"
                    heightClass="h-2"
                  />
                </div>
                <span className="font-mono text-xs font-bold text-[#1E1B4B] tabular-nums">
                  {resumeCoursePct}%
                </span>
              </div>

              <button
                type="button"
                onClick={() => onOpenLesson(resumeLesson.id)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-sm font-semibold rounded-xl transition-colors"
              >
                <span>
                  {resumeInfo.allCompleted ? 'Review Lesson' : 'Continue Learning'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* My Courses */}
        <div className="lg:col-span-4 bg-white border border-[#EAECEF] rounded-2xl p-5 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-[17px] font-bold text-[#1E1B4B]">My Courses</h2>
            <button
              type="button"
              onClick={onOpenCourses}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B21B6] hover:text-[#4C1D95] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            {[
              {
                id: 'python' as CourseId,
                name: 'Python',
                done: pythonDone,
                total: pythonLessons.length,
                pct: pythonPct,
                icon: <PythonEmblem className="w-8 h-8" />,
              },
              {
                id: 'java' as CourseId,
                name: 'Java',
                done: javaDone,
                total: javaLessons.length,
                pct: javaPct,
                icon: <JavaEmblem className="w-8 h-8" />,
              },
            ].map((track) => (
              <div
                key={track.id}
                className="rounded-xl border border-[#EAECEF] bg-[#FAFBFD] p-3.5 flex flex-col justify-between gap-3 hover:border-indigo-200 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center shrink-0">
                      {track.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-bold text-[#1E1B4B] leading-tight">
                        {track.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                        Beginner to Advanced
                      </p>
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-1.5">
                    <p className="text-xs font-semibold text-[#1E1B4B] tabular-nums">
                      {track.done} / {track.total}{' '}
                      <span className="font-normal text-slate-500">Lessons</span>
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1">
                        <ProgressBar
                          percent={track.pct}
                          colorClass="bg-[#5B21B6]"
                          heightClass="h-1.5"
                        />
                      </div>
                      <span className="font-mono text-[11px] font-bold text-[#1E1B4B] tabular-nums">
                        {track.pct}%
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenCourse(track.id)}
                  className="w-full py-2 px-3 rounded-lg bg-[#EDE9FE] hover:bg-[#DDD6FE] text-[#4C1D95] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  {track.done > 0 ? 'Continue Course' : 'Start Course'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Activity */}
        <div className="lg:col-span-4 bg-white border border-[#EAECEF] rounded-2xl p-5 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-display text-[17px] font-bold text-[#1E1B4B]">Weekly Activity</h2>
              <p className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
                {weeklyXpSum > 0 ? `${weeklyXpSum} XP earned this week` : 'Monday to Sunday'}
              </p>
            </div>
            <span className="w-8 h-8 rounded-lg bg-[#EDE9FE] text-[#5B21B6] flex items-center justify-center shrink-0">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>

          <div className="relative flex-1 min-h-[190px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyChartData} margin={{ top: 10, right: 4, left: -24, bottom: 0 }}>
                <defs>
                  <linearGradient id="sqWeeklyBarGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6D28D9" />
                    <stop offset="100%" stopColor="#A5B4FC" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748B', fontSize: 11, fontWeight: 500 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94A3B8', fontSize: 11 }}
                  allowDecimals={false}
                />
                <Tooltip
                  cursor={{ fill: '#F5F3FF' }}
                  formatter={(value) => [`${Number(value ?? 0)} XP`, 'Earned']}
                  contentStyle={{
                    backgroundColor: '#1E1B4B',
                    borderColor: '#312E81',
                    borderRadius: '10px',
                    color: '#FFFFFF',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                  itemStyle={{ color: '#FFFFFF' }}
                  labelStyle={{ color: '#C7D2FE', marginBottom: '2px' }}
                />
                <Bar
                  dataKey="xp"
                  name="XP"
                  fill="url(#sqWeeklyBarGrad)"
                  radius={[8, 8, 4, 4]}
                  maxBarSize={28}
                />
              </BarChart>
            </ResponsiveContainer>

            {weeklyXpSum === 0 && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-6">
                <div className="bg-white/90 border border-indigo-100 rounded-xl px-4 py-2.5 text-center shadow-xs">
                  <p className="text-xs font-semibold text-[#1E1B4B]">No XP logged this week yet</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Complete a lesson or quiz to chart your daily XP.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Bottom 3-Column Row: Recent Activity | Achievements Preview | Next Milestone */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Recent Activity */}
        <div className="lg:col-span-4 bg-white border border-[#EAECEF] rounded-2xl p-5 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-[17px] font-bold text-[#1E1B4B]">Recent Activity</h2>
            <button
              type="button"
              onClick={onOpenProfile}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B21B6] hover:text-[#4C1D95] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentActivities.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-6 px-4 rounded-xl bg-[#FAFBFD] border border-dashed border-slate-200">
              <BookOpen className="w-7 h-7 text-slate-300 mb-2" />
              <p className="text-xs font-semibold text-slate-700">No recent activity yet</p>
              <p className="text-[11px] text-slate-500 mt-1">
                Your completed lessons, quizzes, and unlocked badges will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 flex-1">
              {recentActivities.slice(0, 3).map((act) => {
                const isBadge = act.type === 'badge_unlocked';
                const isQuiz = act.type === 'quiz_passed' || act.type === 'practice_completed';
                return (
                  <div
                    key={act.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          isBadge
                            ? 'bg-amber-50 text-amber-500'
                            : isQuiz
                            ? 'bg-[#EDE9FE] text-[#5B21B6]'
                            : 'bg-emerald-50 text-emerald-600'
                        }`}
                      >
                        {isBadge ? (
                          <Award className="w-4 h-4" />
                        ) : isQuiz ? (
                          <BookOpen className="w-4 h-4" />
                        ) : (
                          <Check className="w-4 h-4" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-[13px] font-semibold text-[#1E1B4B] truncate">
                          {act.title}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {formatRelativeTime(act.createdAt)}
                        </p>
                      </div>
                    </div>
                    {act.xpDelta > 0 && (
                      <span className="font-mono text-xs font-bold text-emerald-600 tabular-nums shrink-0">
                        +{act.xpDelta} XP
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Achievements Preview */}
        <div className="lg:col-span-5 bg-white border border-[#EAECEF] rounded-2xl p-5 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-[17px] font-bold text-[#1E1B4B]">
              Achievements Preview
            </h2>
            <button
              type="button"
              onClick={onOpenAchievements}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B21B6] hover:text-[#4C1D95] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1 items-center">
            {previewBadges.map((badge) => {
              const isUnlocked = unlockedSet.has(badge.id);
              return (
                <button
                  key={badge.id}
                  type="button"
                  onClick={onOpenAchievements}
                  className="flex flex-col items-center text-center p-2.5 rounded-xl hover:bg-[#FAFBFD] transition-colors group"
                >
                  <div className="transition-transform duration-200 group-hover:-translate-y-0.5">
                    <AchievementShieldEmblem
                      badgeId={badge.id}
                      unlocked={isUnlocked}
                      size="md"
                    />
                  </div>
                  <p className="font-display text-xs font-bold text-[#1E1B4B] mt-2 leading-snug line-clamp-2">
                    {badge.title}
                  </p>
                  <p
                    className={`text-[11px] font-semibold mt-0.5 ${
                      isUnlocked ? 'text-emerald-600' : 'text-slate-400'
                    }`}
                  >
                    {isUnlocked ? 'Unlocked' : 'Locked'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Next Milestone Dark Violet Card */}
        <div className="lg:col-span-3 rounded-2xl bg-gradient-to-br from-[#2E1065] via-[#3730A3] to-[#4F46E5] p-5 text-white shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-center gap-3.5 relative z-10">
            <div className="w-16 h-16 shrink-0">
              <TrophyVisual className="w-full h-full" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-indigo-200 font-medium">Next Milestone</p>
              <h2 className="font-display text-lg font-extrabold text-white leading-tight mt-0.5">
                Reach Level {level + 1}
              </h2>
              <div className="mt-2.5">
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#A78BFA] rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${levelPercent}%` }}
                  />
                </div>
              </div>
              <p className="font-mono text-xs font-bold text-indigo-100 mt-1.5 tabular-nums">
                {xpIntoLevel} / {xpForNextLevel} XP
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-end justify-between gap-3 relative z-10">
            <p className="text-[11px] text-indigo-100/90 leading-relaxed">
              Earn {xpRemaining} more XP to unlock Level {level + 1}!
            </p>
            <button
              type="button"
              onClick={() => onOpenLesson(resumeLesson.id)}
              aria-label="Continue next lesson toward milestone"
              className="w-9 h-9 rounded-full bg-white text-[#3730A3] hover:bg-indigo-50 flex items-center justify-center shrink-0 transition-colors shadow-sm"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
