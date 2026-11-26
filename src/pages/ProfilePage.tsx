import React, { useEffect, useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  Edit3,
  Flame,
  Mail,
  Save,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { ProgressBar } from '../components/AnimatedCounter';
import { useAuth } from '../context/AuthContext';
import { javaLessons } from '../data/javaCourse';
import { pythonLessons } from '../data/pythonCourse';
import { ACHIEVEMENTS, getLevelProgress } from '../lib/gamification';
import { updateUserProfileInfo } from '../services/progressService';

interface ProfilePageProps {
  onNotify: (title: string, detail?: string, variant?: 'success' | 'badge' | 'info') => void;
}

export function ProfilePage({ onNotify }: ProfilePageProps) {
  const { user, profile, quizAttempts, recentActivities, achievements } = useAuth();

  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [preferredTrack, setPreferredTrack] = useState<'python' | 'java' | 'both'>(
    profile?.preferredTrack || 'both'
  );
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (profile && !editing) {
      setDisplayName(profile.displayName);
      setBio(profile.bio);
      setPreferredTrack(profile.preferredTrack);
    }
  }, [profile, editing]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setFormError(null);

    if (displayName.trim().length < 2) {
      setFormError('Display name must be at least 2 characters.');
      return;
    }
    if (bio.trim().length > 240) {
      setFormError('Bio must be 240 characters or fewer.');
      return;
    }

    setSaving(true);
    try {
      await updateUserProfileInfo(user.uid, {
        displayName,
        bio,
        preferredTrack,
      });
      setEditing(false);
      onNotify('Profile Updated', 'Your student profile details have been saved.', 'success');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to save profile.');
    } finally {
      setSaving(false);
    }
  };

  const initials = (profile?.displayName || 'SQ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  const totalXp = profile?.totalXp ?? 0;
  const { level, xpIntoLevel, xpForNextLevel, percent: levelPercent } = getLevelProgress(totalXp);

  const pythonPct = Math.round(
    ((profile?.pythonCompletedCount ?? 0) / pythonLessons.length) * 100
  );
  const javaPct = Math.round(((profile?.javaCompletedCount ?? 0) / javaLessons.length) * 100);

  const unlockedSet = new Set(profile?.unlockedBadgeIds ?? []);
  const earnedBadges = ACHIEVEMENTS.filter(
    (b) => unlockedSet.has(b.id) || achievements.some((a) => a.badgeId === b.id)
  );

  const joinedLabel = profile?.createdAt
    ? profile.createdAt.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'Recently joined';

  return (
    <div className="space-y-6 animate-fade-slide-up">
      {/* Student Identity & Edit Profile Card */}
      <section className="bg-white border border-[#EAECEF] rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5B21B6] to-[#4338CA] text-white font-display text-xl font-extrabold flex items-center justify-center shrink-0 shadow-sm shadow-indigo-950/15">
              {initials || 'SQ'}
            </div>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-[#1E1B4B]">
                {profile?.displayName || 'Student'}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#5B21B6]" />
                  {profile?.email}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#5B21B6]" />
                  Joined {joinedLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">Focus: {profile?.preferredTrack || 'both'}</span>
              </div>
              {profile?.bio && (
                <p className="text-sm text-slate-600 mt-3 max-w-2xl leading-relaxed">
                  {profile.bio}
                </p>
              )}
            </div>
          </div>

          {!editing && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#4C1D95] bg-[#EDE9FE] hover:bg-[#DDD6FE] rounded-xl transition-colors shrink-0 self-start"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Profile</span>
            </button>
          )}
        </div>

        {editing && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-6 pt-6 border-t border-slate-100 space-y-4 max-w-xl"
          >
            {formError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
                {formError}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="prof-name">
                Student Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={80}
                required
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5B21B6]/15 focus:border-[#5B21B6]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="prof-bio">
                Learning Bio (optional)
              </label>
              <textarea
                id="prof-bio"
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                maxLength={240}
                placeholder="Share your programming goals or focus areas..."
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5B21B6]/15 focus:border-[#5B21B6] resize-none"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                Preferred Track
              </span>
              <div className="inline-flex gap-2">
                {(['both', 'python', 'java'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setPreferredTrack(t)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl border capitalize ${
                      preferredTrack === t
                        ? 'border-[#5B21B6] bg-[#EDE9FE] text-[#4C1D95]'
                        : 'border-[#E5E7EB] bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#5B21B6] hover:bg-[#4C1D95] disabled:opacity-60 rounded-xl"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saving ? 'Saving...' : 'Save Changes'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setFormError(null);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-[#E5E7EB] hover:bg-slate-50 rounded-xl"
              >
                <X className="w-3.5 h-3.5" />
                <span>Cancel</span>
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Metrics Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#EAECEF] rounded-2xl p-5 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 flex items-center justify-between">
            <span>Total XP</span>
            <Sparkles className="w-4 h-4 text-[#5B21B6]" />
          </p>
          <p className="font-display text-2xl font-extrabold text-[#1E1B4B] mt-2 tabular-nums">
            {totalXp.toLocaleString()} XP
          </p>
          <p className="text-xs text-slate-500 mt-1 tabular-nums">
            {xpIntoLevel}/{xpForNextLevel} XP in Level {level}
          </p>
        </div>

        <div className="bg-white border border-[#EAECEF] rounded-2xl p-5 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 flex items-center justify-between">
            <span>Current Level</span>
            <Award className="w-4 h-4 text-[#5B21B6]" />
          </p>
          <p className="font-display text-2xl font-extrabold text-[#1E1B4B] mt-2 tabular-nums">
            Level {level}
          </p>
          <div className="mt-2.5">
            <ProgressBar percent={levelPercent} colorClass="bg-[#5B21B6]" heightClass="h-1.5" />
          </div>
        </div>

        <div className="bg-white border border-[#EAECEF] rounded-2xl p-5 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 flex items-center justify-between">
            <span>Learning Streak</span>
            <Flame className="w-4 h-4 text-orange-500" />
          </p>
          <p className="font-display text-2xl font-extrabold text-[#1E1B4B] mt-2 tabular-nums">
            {profile?.currentStreak ?? 0} days
          </p>
          <p className="text-xs text-slate-500 mt-1 tabular-nums">
            Longest: {profile?.longestStreak ?? 0} days
          </p>
        </div>

        <div className="bg-white border border-[#EAECEF] rounded-2xl p-5 shadow-xs">
          <p className="text-xs font-semibold text-slate-500 flex items-center justify-between">
            <span>Completed Lessons</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </p>
          <p className="font-display text-2xl font-extrabold text-[#1E1B4B] mt-2 tabular-nums">
            {profile?.completedLessonIds.length ?? 0}
          </p>
          <p className="text-xs text-slate-500 mt-1 tabular-nums">
            {quizAttempts.length} assessments submitted
          </p>
        </div>
      </section>

      {/* Course Progress & Earned Badges */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#EAECEF] rounded-2xl p-6 space-y-5 shadow-xs">
          <h2 className="font-display text-base font-bold text-[#1E1B4B]">Course Track Progress</h2>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-[#1E1B4B]">Python Programming</span>
              <span className="font-mono text-xs text-slate-600 tabular-nums">
                {profile?.pythonCompletedCount ?? 0}/{pythonLessons.length} lessons ({pythonPct}%)
              </span>
            </div>
            <ProgressBar percent={pythonPct} colorClass="bg-[#5B21B6]" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-[#1E1B4B]">Java Programming</span>
              <span className="font-mono text-xs text-slate-600 tabular-nums">
                {profile?.javaCompletedCount ?? 0}/{javaLessons.length} lessons ({javaPct}%)
              </span>
            </div>
            <ProgressBar percent={javaPct} colorClass="bg-[#4F46E5]" />
          </div>
        </div>

        <div className="bg-white border border-[#EAECEF] rounded-2xl p-6 shadow-xs">
          <h2 className="font-display text-base font-bold text-[#1E1B4B] mb-4">
            Earned Badges ({earnedBadges.length}/{ACHIEVEMENTS.length})
          </h2>
          {earnedBadges.length === 0 ? (
            <p className="text-sm text-slate-500">
              Complete your first lesson or quiz to unlock your first achievement badge.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {earnedBadges.map((b) => (
                <div
                  key={b.id}
                  className="border border-emerald-200 bg-emerald-50/40 rounded-xl p-3 flex items-start gap-2.5"
                >
                  <Trophy className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[#1E1B4B]">{b.title}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{b.requirementLabel}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Assessment Results & Recent Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#EAECEF] rounded-2xl p-6 shadow-xs">
          <h2 className="font-display text-base font-bold text-[#1E1B4B] mb-4">
            Assessment Results
          </h2>
          {quizAttempts.length === 0 ? (
            <p className="text-sm text-slate-500">
              No assessments submitted yet. Complete a lesson quiz or practice session to record
              results here.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="pb-2 font-semibold">Assessment</th>
                    <th className="pb-2 font-semibold">Track</th>
                    <th className="pb-2 font-semibold text-right">Score</th>
                    <th className="pb-2 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quizAttempts.slice(0, 8).map((att) => (
                    <tr key={att.id}>
                      <td className="py-2.5 pr-3 font-medium text-[#1E1B4B] truncate max-w-[180px]">
                        {att.topicId}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-600 capitalize">{att.courseId}</td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-[#1E1B4B]">
                        {att.score}/{att.totalQuestions} ({att.percentage}%)
                      </td>
                      <td
                        className={`py-2.5 text-right font-semibold ${
                          att.passed ? 'text-emerald-600' : 'text-amber-600'
                        }`}
                      >
                        {att.passed ? 'Passed' : 'Review'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="bg-white border border-[#EAECEF] rounded-2xl p-6 shadow-xs">
          <h2 className="font-display text-base font-bold text-[#1E1B4B] mb-4">Recent Activity</h2>
          {recentActivities.length === 0 ? (
            <p className="text-sm text-slate-500">
              Your learning timeline will populate automatically as you complete lessons and quizzes.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentActivities.slice(0, 8).map((act) => (
                <div
                  key={act.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1E1B4B] truncate">{act.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{act.description}</p>
                  </div>
                  {act.xpDelta > 0 && (
                    <span className="font-mono text-xs font-bold text-emerald-600 tabular-nums shrink-0">
                      +{act.xpDelta} XP
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
