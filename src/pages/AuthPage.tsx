import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Code2, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { WelcomeDeveloperIllustration } from '../components/SkillQuestVisuals';
import { useAuth } from '../context/AuthContext';

type AuthMode = 'login' | 'signup' | 'forgot';

function mapAuthError(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes('auth/operation-not-allowed')) {
    return 'Email/Password sign-in is not enabled in the Firebase Console yet. Enable Authentication -> Sign-in method -> Email/Password in your Firebase project, or use Google Sign-In below.';
  }
  if (msg.includes('auth/invalid-credential') || msg.includes('auth/wrong-password')) {
    return 'Incorrect email or password. Please verify your credentials and try again.';
  }
  if (msg.includes('auth/user-not-found')) {
    return 'No account found with that email address.';
  }
  if (msg.includes('auth/email-already-in-use')) {
    return 'An account with this email already exists. Try signing in instead.';
  }
  if (msg.includes('auth/weak-password')) {
    return 'Password should be at least 6 characters long.';
  }
  if (msg.includes('auth/too-many-requests')) {
    return 'Too many attempts. Please wait a moment before trying again.';
  }
  if (msg.includes('auth/popup-closed-by-user')) {
    return 'Sign-in popup was closed before completion.';
  }
  return msg || 'Authentication failed. Please try again.';
}

export function AuthPage() {
  const { loginWithEmail, signupWithEmail, loginWithGoogle, sendResetEmail } = useAuth();

  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [preferredTrack, setPreferredTrack] = useState<'python' | 'java' | 'both'>('both');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setError(null);
    setResetSent(false);
  };

  const validateEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResetSent(false);

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'forgot') {
      setSubmitting(true);
      try {
        await sendResetEmail(email);
        setResetSent(true);
      } catch (err) {
        setError(mapAuthError(err));
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'signup') {
      if (name.trim().length < 2) {
        setError('Please enter your full name (at least 2 characters).');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await loginWithEmail(email, password);
      } else {
        await signupWithEmail(name, email, password, preferredTrack);
      }
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setSubmitting(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] flex flex-col lg:flex-row">
      {/* Left Editorial Overview Column */}
      <div className="lg:w-1/2 bg-white border-b lg:border-b-0 lg:border-r border-[#EAECEF] p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6D28D9] to-[#4338CA] text-white flex items-center justify-center shadow-sm shadow-indigo-900/15">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display text-xl font-extrabold tracking-tight text-[#1E1B4B] block leading-none">
                SkillQuest
              </span>
              <span className="text-[11px] text-slate-400 font-medium block mt-1">
                Learn · Practice · Grow
              </span>
            </div>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] tracking-tight leading-tight max-w-xl [text-wrap:balance]">
            Master <span className="text-[#5B21B6]">Python and Java</span> through structured lessons
            and real practice.
          </h1>
          <p className="mt-4 text-base text-slate-600 max-w-lg leading-relaxed">
            Build fluency step by step across 23 curated modules, verify your understanding with
            interactive quizzes, run code in a live playground, and track every XP milestone.
          </p>

          <div className="mt-8 rounded-2xl border border-indigo-100 bg-gradient-to-br from-[#EEF2FF] via-[#EAE8FF] to-[#DFDBFF] overflow-hidden p-6 flex items-center justify-center aspect-[16/9]">
            <WelcomeDeveloperIllustration className="w-full h-full max-h-64" />
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 grid grid-cols-3 gap-6">
          <div>
            <p className="font-display text-2xl font-extrabold text-[#1E1B4B] tabular-nums">46</p>
            <p className="text-xs text-slate-500 mt-0.5">Structured lessons</p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold text-[#1E1B4B] tabular-nums">23</p>
            <p className="text-xs text-slate-500 mt-0.5">Python & Java modules</p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold text-[#1E1B4B] tabular-nums">7</p>
            <p className="text-xs text-slate-500 mt-0.5">Achievement badges</p>
          </div>
        </div>
      </div>

      {/* Right Authentication Form Column */}
      <div className="lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md bg-white border border-[#EAECEF] rounded-2xl p-6 sm:p-8 shadow-xs">
          {/* Mode Tabs */}
          {mode !== 'forgot' && (
            <div className="grid grid-cols-2 gap-1 p-1 bg-[#F4F5FA] rounded-xl mb-6">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`py-2 text-sm font-semibold rounded-lg transition-colors ${
                  mode === 'login'
                    ? 'bg-white text-[#1E1B4B] shadow-xs'
                    : 'text-slate-600 hover:text-[#1E1B4B]'
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className={`py-2 text-sm font-semibold rounded-lg transition-colors ${
                  mode === 'signup'
                    ? 'bg-white text-[#1E1B4B] shadow-xs'
                    : 'text-slate-600 hover:text-[#1E1B4B]'
                }`}
              >
                Create Account
              </button>
            </div>
          )}

          <div className="mb-6">
            <h2 className="font-display text-xl font-extrabold text-[#1E1B4B]">
              {mode === 'login' && 'Welcome back'}
              {mode === 'signup' && 'Start your learning journey'}
              {mode === 'forgot' && 'Reset your password'}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {mode === 'login' && 'Sign in with your SkillQuest email and password.'}
              {mode === 'signup' && 'Create a student profile to save progress, XP, and streaks.'}
              {mode === 'forgot' && 'Enter your email address and we will send a reset link.'}
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-800 leading-relaxed">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          {resetSent && (
            <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-800 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              <span>
                Password reset instructions sent to <strong>{email}</strong>. Check your inbox and
                spam folder.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="auth-name">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Rivera"
                    required
                    className="w-full pl-10 pr-3 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5B21B6]/15 focus:border-[#5B21B6]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="auth-email">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu"
                  required
                  className="w-full pl-10 pr-3 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5B21B6]/15 focus:border-[#5B21B6]"
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-700" htmlFor="auth-password">
                    Password
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => switchMode('forgot')}
                      className="text-xs font-semibold text-[#5B21B6] hover:text-[#4C1D95]"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    required
                    className="w-full pl-10 pr-10 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5B21B6]/15 focus:border-[#5B21B6]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'signup' && (
              <>
                <div>
                  <label
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                    htmlFor="auth-confirm"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-confirm"
                      type={showConfirm ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      required
                      className="w-full pl-10 pr-10 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5B21B6]/15 focus:border-[#5B21B6]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((v) => !v)}
                      aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
                    >
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Primary Learning Track
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'both', label: 'Both' },
                      { id: 'python', label: 'Python' },
                      { id: 'java', label: 'Java' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPreferredTrack(opt.id as 'python' | 'java' | 'both')}
                        className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-colors ${
                          preferredTrack === opt.id
                            ? 'border-[#5B21B6] bg-[#EDE9FE] text-[#4C1D95]'
                            : 'border-[#E5E7EB] bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 bg-[#5B21B6] hover:bg-[#4C1D95] disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm shadow-indigo-950/10"
            >
              {submitting
                ? 'Please wait...'
                : mode === 'login'
                ? 'Log In'
                : mode === 'signup'
                ? 'Create Account'
                : 'Send Reset Link'}
            </button>
          </form>

          {mode === 'forgot' ? (
            <button
              type="button"
              onClick={() => switchMode('login')}
              className="mt-5 w-full text-center text-xs font-semibold text-slate-600 hover:text-[#1E1B4B]"
            >
              Back to Log In
            </button>
          ) : (
            <>
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white px-3 text-slate-400">or continue with</span>
                </div>
              </div>

              <button
                type="button"
                disabled={submitting}
                onClick={handleGoogleSignIn}
                className="w-full py-2.5 px-4 bg-white border border-[#E5E7EB] hover:bg-slate-50 disabled:opacity-60 text-[#1E1B4B] text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2.5"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
