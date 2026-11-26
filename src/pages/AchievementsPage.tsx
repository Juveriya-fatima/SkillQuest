import { CheckCircle2, Lock } from 'lucide-react';
import { ProgressBar } from '../components/AnimatedCounter';
import { AchievementShieldEmblem } from '../components/SkillQuestVisuals';
import { useAuth } from '../context/AuthContext';
import { javaLessons } from '../data/javaCourse';
import { pythonLessons } from '../data/pythonCourse';
import { ACHIEVEMENTS } from '../lib/gamification';

export function AchievementsPage() {
  const { profile, achievements } = useAuth();

  const unlockedMap = new Map(achievements.map((a) => [a.badgeId, a]));
  const unlockedIds = new Set(profile?.unlockedBadgeIds ?? []);

  const totalLessons = profile?.completedLessonIds.length ?? 0;
  const pythonCount = profile?.pythonCompletedCount ?? 0;
  const javaCount = profile?.javaCompletedCount ?? 0;
  const passedQuizzes = profile?.passedQuizIds.length ?? 0;
  const longestStreak = profile?.longestStreak ?? 0;
  const fullCourseDone =
    pythonCount >= pythonLessons.length || javaCount >= javaLessons.length ? 1 : 0;

  const progressForBadge = (id: string): { current: number; target: number } => {
    switch (id) {
      case 'first_step':
        return { current: Math.min(1, totalLessons), target: 1 };
      case 'python_explorer':
        return { current: Math.min(3, pythonCount), target: 3 };
      case 'java_explorer':
        return { current: Math.min(3, javaCount), target: 3 };
      case 'quiz_master':
        return { current: Math.min(3, passedQuizzes), target: 3 };
      case 'seven_day_streak':
        return { current: Math.min(7, longestStreak), target: 7 };
      case 'knowledge_seeker':
        return { current: Math.min(10, totalLessons), target: 10 };
      case 'learning_champion':
        return { current: fullCourseDone, target: 1 };
      default:
        return { current: 0, target: 1 };
    }
  };

  const unlockedCount = ACHIEVEMENTS.filter(
    (b) => unlockedIds.has(b.id) || unlockedMap.has(b.id)
  ).length;

  return (
    <div className="space-y-6 animate-fade-slide-up">
      {/* Overview Header */}
      <section className="bg-gradient-to-r from-[#EEF2FF] via-[#EAE8FF] to-[#E0E7FF] border border-indigo-100 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div>
          <p className="text-xs font-semibold text-[#5B21B6] mb-1">Achievement Milestones</p>
          <h1 className="font-display text-2xl font-extrabold text-[#1E1B4B]">
            Badges & Recognition
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Badges unlock automatically as you complete lessons, pass quizzes, and sustain study
            streaks.
          </p>
        </div>

        <div className="bg-white/95 border border-white rounded-2xl px-6 py-4 shrink-0 text-center shadow-xs">
          <p className="font-display text-2xl font-extrabold text-[#1E1B4B] tabular-nums">
            {unlockedCount} / {ACHIEVEMENTS.length}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">Badges Unlocked</p>
        </div>
      </section>

      {/* Badge Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {ACHIEVEMENTS.map((badge) => {
          const isUnlocked = unlockedIds.has(badge.id) || unlockedMap.has(badge.id);
          const record = unlockedMap.get(badge.id);
          const prog = progressForBadge(badge.id);
          const pct = isUnlocked ? 100 : Math.round((prog.current / prog.target) * 100);

          return (
            <div
              key={badge.id}
              className={`rounded-2xl border p-6 flex flex-col justify-between transition-colors shadow-xs bg-white ${
                isUnlocked ? 'border-emerald-200' : 'border-[#EAECEF]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <AchievementShieldEmblem
                    badgeId={badge.id}
                    unlocked={isUnlocked}
                    size="sm"
                  />

                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      isUnlocked ? 'text-emerald-600' : 'text-slate-400'
                    }`}
                  >
                    {isUnlocked ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Unlocked</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>Locked</span>
                      </>
                    )}
                  </span>
                </div>

                <h2 className="font-display text-lg font-bold text-[#1E1B4B]">{badge.title}</h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{badge.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{badge.requirementLabel}</span>
                  <span className="font-mono tabular-nums font-semibold text-[#1E1B4B]">
                    {isUnlocked ? 'Complete' : `${prog.current}/${prog.target}`}
                  </span>
                </div>
                <ProgressBar
                  percent={pct}
                  colorClass={isUnlocked ? 'bg-emerald-500' : 'bg-[#5B21B6]'}
                  heightClass="h-1.5"
                />
                {isUnlocked && record?.unlockedAt && (
                  <p className="text-xs text-slate-400 pt-1">
                    Earned on {record.unlockedAt.toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
