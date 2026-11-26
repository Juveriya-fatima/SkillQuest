import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  KeyRound,
  LogOut,
  Mail,
  Save,
  ShieldCheck,
  Sliders,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { updateUserProfileInfo } from '../services/progressService';
import { WorkspacePreferences } from '../types';

interface SettingsPageProps {
  preferences: WorkspacePreferences;
  onUpdatePreferences: (next: WorkspacePreferences) => void;
  onNotify: (title: string, detail?: string, variant?: 'success' | 'badge' | 'info') => void;
}

export function SettingsPage({
  preferences,
  onUpdatePreferences,
  onNotify,
}: SettingsPageProps) {
  const { user, profile, sendResetEmail, logout } = useAuth();

  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [preferredTrack, setPreferredTrack] = useState<'python' | 'java' | 'both'>(
    profile?.preferredTrack || 'both'
  );
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  const [resetSending, setResetSending] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName);
      setBio(profile.bio);
      setPreferredTrack(profile.preferredTrack);
    }
  }, [profile]);

  const handleSaveAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setProfileError(null);

    if (displayName.trim().length < 2) {
      setProfileError('Display name must be at least 2 characters.');
      return;
    }
    if (bio.trim().length > 240) {
      setProfileError('Bio must be 240 characters or fewer.');
      return;
    }

    setSavingProfile(true);
    try {
      await updateUserProfileInfo(user.uid, {
        displayName,
        bio,
        preferredTrack,
      });
      onNotify('Settings Saved', 'Your learning profile preferences have been updated.', 'success');
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : 'Unable to save settings.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordReset = async () => {
    const targetEmail = profile?.email || user?.email;
    if (!targetEmail) return;
    setResetSending(true);
    setResetError(null);
    setResetSent(false);
    try {
      await sendResetEmail(targetEmail);
      setResetSent(true);
      onNotify(
        'Reset Email Sent',
        `Password reset instructions sent to ${targetEmail}.`,
        'info'
      );
    } catch (err) {
      setResetError(err instanceof Error ? err.message : 'Failed to send password reset email.');
    } finally {
      setResetSending(false);
    }
  };

  const providerLabel =
    user?.providerData?.some((p) => p.providerId === 'google.com')
      ? 'Google Account'
      : 'Email & Password';

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-slide-up">
      {/* Page Header */}
      <section className="bg-white border border-[#EAECEF] rounded-2xl p-6 sm:p-7 shadow-xs">
        <p className="text-xs font-semibold text-[#5B21B6] mb-1">Workspace Preferences</p>
        <h1 className="font-display text-2xl font-extrabold text-[#1E1B4B]">Settings</h1>
        <p className="text-sm text-slate-600 mt-1">
          Manage your student profile, preferred programming track, coding editor settings, and
          account security.
        </p>
      </section>

      {/* Account & Curriculum Preferences */}
      <section className="bg-white border border-[#EAECEF] rounded-2xl p-6 sm:p-7 shadow-xs">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] text-[#5B21B6] flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-[#1E1B4B]">
              Profile & Learning Track
            </h2>
            <p className="text-xs text-slate-500">
              Synced directly to your SkillQuest student record.
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveAccount} className="space-y-4 max-w-xl">
          {profileError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
              {profileError}
            </div>
          )}

          <div>
            <label htmlFor="settings-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Display Name
            </label>
            <input
              id="settings-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              maxLength={80}
              required
              className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5B21B6]/15 focus:border-[#5B21B6]"
            />
          </div>

          <div>
            <label htmlFor="settings-bio" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Learning Bio
            </label>
            <textarea
              id="settings-bio"
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={240}
              placeholder="Share your learning goals or current focus..."
              className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5B21B6]/15 focus:border-[#5B21B6] resize-none"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-1.5">
              Primary Course Track
            </span>
            <div className="inline-flex flex-wrap gap-2">
              {(['both', 'python', 'java'] as const).map((track) => (
                <button
                  key={track}
                  type="button"
                  onClick={() => setPreferredTrack(track)}
                  className={`px-4 py-2 text-xs font-semibold rounded-xl border capitalize transition-colors ${
                    preferredTrack === track
                      ? 'border-[#5B21B6] bg-[#EDE9FE] text-[#4C1D95]'
                      : 'border-[#E5E7EB] bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {track === 'both' ? 'Python & Java' : track}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={savingProfile}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#5B21B6] hover:bg-[#4C1D95] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>{savingProfile ? 'Saving...' : 'Save Account Preferences'}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Coding Playground & Notification Preferences */}
      <section className="bg-white border border-[#EAECEF] rounded-2xl p-6 sm:p-7 shadow-xs space-y-6">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] text-[#5B21B6] flex items-center justify-center">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-[#1E1B4B]">
              Editor & Study Experience
            </h2>
            <p className="text-xs text-slate-500">
              Applies immediately to your Coding Playground and Practice Arena.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
              <Code2 className="w-3.5 h-3.5 text-[#5B21B6]" />
              Code Editor Font Size
            </span>
            <div className="inline-flex gap-2">
              {([13, 14, 15, 16] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => {
                    onUpdatePreferences({ ...preferences, editorFontSize: sz });
                    onNotify('Editor Updated', `Code font size set to ${sz}px.`, 'info');
                  }}
                  className={`px-3.5 py-2 text-xs font-mono font-semibold rounded-xl border transition-colors ${
                    preferences.editorFontSize === sz
                      ? 'border-[#5B21B6] bg-[#EDE9FE] text-[#4C1D95]'
                      : 'border-[#E5E7EB] bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {sz}px
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-2">
              Daily Study Target
            </span>
            <div className="inline-flex flex-wrap gap-2">
              {([
                { xp: 25, label: '25 XP (Casual)' },
                { xp: 50, label: '50 XP (Regular)' },
                { xp: 100, label: '100 XP (Intense)' },
              ] as const).map((opt) => (
                <button
                  key={opt.xp}
                  type="button"
                  onClick={() => {
                    onUpdatePreferences({ ...preferences, dailyXpGoal: opt.xp });
                    onNotify('Goal Updated', `Daily study target set to ${opt.xp} XP.`, 'info');
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors ${
                    preferences.dailyXpGoal === opt.xp
                      ? 'border-[#5B21B6] bg-[#EDE9FE] text-[#4C1D95]'
                      : 'border-[#E5E7EB] bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#1E1B4B]">Reward & Badge Notifications</p>
            <p className="text-xs text-slate-500 mt-0.5">
              Show instant XP and badge unlock confirmation banners when completing lessons.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={preferences.showMotivationalToasts}
            onClick={() =>
              onUpdatePreferences({
                ...preferences,
                showMotivationalToasts: !preferences.showMotivationalToasts,
              })
            }
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
              preferences.showMotivationalToasts ? 'bg-[#5B21B6]' : 'bg-slate-200'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                preferences.showMotivationalToasts ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Security & Session */}
      <section className="bg-white border border-[#EAECEF] rounded-2xl p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] text-[#5B21B6] flex items-center justify-center">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-[#1E1B4B]">
              Security & Account Session
            </h2>
            <p className="text-xs text-slate-500">
              Manage authentication credentials and active session.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAFBFD] border border-[#EAECEF] rounded-xl p-4 text-xs">
          <div>
            <p className="text-slate-400 font-medium">Registered Email</p>
            <p className="text-sm font-semibold text-[#1E1B4B] mt-0.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#5B21B6]" />
              <span>{profile?.email || user?.email || '—'}</span>
            </p>
          </div>
          <div>
            <p className="text-slate-400 font-medium">Authentication Method</p>
            <p className="text-sm font-semibold text-[#1E1B4B] mt-0.5">{providerLabel}</p>
          </div>
        </div>

        {resetSent && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Password reset email sent. Check your inbox to update your password.</span>
          </div>
        )}

        {resetError && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
            {resetError}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            disabled={resetSending}
            onClick={handlePasswordReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#4C1D95] bg-[#EDE9FE] hover:bg-[#DDD6FE] disabled:opacity-60 rounded-xl transition-colors"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>{resetSending ? 'Sending...' : 'Send Password Reset Email'}</span>
          </button>

          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out of SkillQuest</span>
          </button>
        </div>
      </section>
    </div>
  );
}
