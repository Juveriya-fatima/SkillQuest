import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getAdjacentLessons } from '../data/courses';
import {
  completeLessonWithRewards,
  recordLessonAccess,
  submitQuizWithRewards,
} from '../services/progressService';
import { AchievementDefinition, CourseId, Lesson } from '../types';

interface LessonPageProps {
  lesson: Lesson;
  onBackToCourse: (courseId: CourseId) => void;
  onSelectLesson: (lessonId: string) => void;
  onOpenInPlayground: (language: CourseId, code: string) => void;
  onNotify: (title: string, detail?: string, variant?: 'success' | 'badge' | 'info') => void;
}

export function LessonPage({
  lesson,
  onBackToCourse,
  onSelectLesson,
  onOpenInPlayground,
  onNotify,
}: LessonPageProps) {
  const { user, profile, lessonProgress } = useAuth();
  const { prev, next } = getAdjacentLessons(lesson);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [completing, setCompleting] = useState(false);

  // Knowledge-Check Quiz State
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizResult, setQuizResult] = useState<{
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
    xpGained: number;
    alreadyRewarded: boolean;
  } | null>(null);
  const [submittingQuiz, setSubmittingQuiz] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const isCompleted =
    Boolean(profile?.completedLessonIds.includes(lesson.id)) ||
    Boolean(lessonProgress[lesson.id]?.completed);
  const isQuizPassedPreviously =
    Boolean(profile?.passedQuizIds.includes(lesson.id)) ||
    Boolean(lessonProgress[lesson.id]?.quizPassed);

  useEffect(() => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setQuizResult(null);
    setShowHint(false);
    setActionError(null);

    if (user) {
      recordLessonAccess(user.uid, lesson).catch((err) => {
        console.error('Failed to record lesson access:', err);
      });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lesson.id, user]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify('Copy failed', 'Clipboard access was blocked by the browser.', 'info');
    }
  };

  const notifyBadges = (badges: AchievementDefinition[]) => {
    badges.forEach((b) => {
      onNotify(`Badge Unlocked: ${b.title}`, b.description, 'badge');
    });
  };

  const handleMarkComplete = async () => {
    if (!user || isCompleted || completing) return;
    setCompleting(true);
    setActionError(null);
    try {
      const outcome = await completeLessonWithRewards(user.uid, lesson);
      if (!outcome.alreadyCompleted) {
        const bonusMsg =
          outcome.courseCompletedBonus > 0
            ? `Includes +${outcome.courseCompletedBonus} XP track completion bonus.`
            : 'Saved to your student progress.';
        onNotify(`Lesson Completed (+${outcome.xpGained} XP)`, bonusMsg, 'success');
        notifyBadges(outcome.newlyUnlockedBadges);
      }
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Unable to save lesson completion right now.'
      );
    } finally {
      setCompleting(false);
    }
  };

  const handleSubmitQuiz = async () => {
    if (!user) return;
    const total = lesson.quiz.length;
    const answeredCount = Object.keys(selectedAnswers).length;
    if (answeredCount < total) {
      setActionError(`Please answer all ${total} knowledge-check questions before submitting.`);
      return;
    }

    setActionError(null);
    setSubmittingQuiz(true);
    let score = 0;
    for (const q of lesson.quiz) {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score++;
      }
    }

    try {
      const res = await submitQuizWithRewards({
        uid: user.uid,
        topicId: lesson.id,
        courseId: lesson.courseId,
        moduleId: lesson.moduleId,
        title: `${lesson.title} Quiz`,
        difficulty:
          lesson.level === 'Beginner'
            ? 'beginner'
            : lesson.level === 'Intermediate'
            ? 'intermediate'
            : 'advanced',
        score,
        totalQuestions: total,
        isLessonQuiz: true,
      });

      setQuizSubmitted(true);
      setQuizResult({
        score,
        total,
        percentage: res.percentage,
        passed: res.passed,
        xpGained: res.xpGained,
        alreadyRewarded: res.alreadyRewarded,
      });

      if (res.xpGained > 0) {
        onNotify(
          `Quiz Passed (+${res.xpGained} XP)`,
          `Score: ${score}/${total} (${res.percentage}%)`,
          'success'
        );
      } else if (res.passed) {
        onNotify(
          'Quiz Passed',
          `Score: ${score}/${total} (${res.percentage}%). Assessment XP already claimed.`,
          'info'
        );
      }
      notifyBadges(res.newlyUnlockedBadges);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to submit quiz.');
    } finally {
      setSubmittingQuiz(false);
    }
  };

  const handleRetryQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setQuizResult(null);
    setActionError(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-slide-up">
      {/* Breadcrumb & Header */}
      <div>
        <button
          type="button"
          onClick={() => onBackToCourse(lesson.courseId)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B21B6] hover:text-[#4C1D95] mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to {lesson.courseId === 'python' ? 'Python' : 'Java'} Curriculum</span>
        </button>

        <div className="bg-white border border-[#EAECEF] rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
            <span className="font-bold text-[#5B21B6]">
              {lesson.courseId === 'python' ? 'Python' : 'Java'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Module {lesson.moduleNumber}: {lesson.moduleTitle}
            </span>
            <span aria-hidden="true">·</span>
            <span>{lesson.level}</span>
            <span aria-hidden="true">·</span>
            <span>{lesson.durationMinutes} min</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Completed
                </span>
              </>
            )}
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E1B4B] tracking-tight [text-wrap:balance]">
            {lesson.title}
          </h1>

          {/* Learning Objectives */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <h2 className="text-xs font-bold text-[#1E1B4B] mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#5B21B6]" />
              Learning Objectives
            </h2>
            <ul className="space-y-2">
              {lesson.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Simple Explanations & Important Concepts */}
      <section className="bg-white border border-[#EAECEF] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div>
          <h2 className="font-display text-lg font-bold text-[#1E1B4B] mb-3">
            Concept Explanation
          </h2>
          <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
            {lesson.explanation.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100">
          <h3 className="font-display text-base font-bold text-[#1E1B4B] mb-4">
            Key Concepts to Remember
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {lesson.concepts.map((c, idx) => (
              <div key={idx} className="bg-[#FAFBFD] border border-[#EAECEF] rounded-xl p-4">
                <p className="text-sm font-bold text-[#1E1B4B]">{c.title}</p>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Syntax, Programming Example & Expected Output */}
      <section className="bg-white border border-[#EAECEF] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <h2 className="font-display text-base font-bold text-[#1E1B4B]">Syntax Pattern</h2>
            <button
              type="button"
              onClick={() => handleCopy(lesson.syntax, 'syntax')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#1E1B4B] px-2.5 py-1 rounded-lg border border-[#E5E7EB] hover:bg-slate-50"
            >
              {copiedKey === 'syntax' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'syntax' ? 'Copied' : 'Copy Syntax'}</span>
            </button>
          </div>
          <pre className="bg-[#1E1B4B] text-indigo-50 font-mono text-xs sm:text-sm p-4 rounded-xl overflow-x-auto leading-relaxed">
            <code>{lesson.syntax}</code>
          </pre>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <h2 className="font-display text-base font-bold text-[#1E1B4B] flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#5B21B6]" />
              Complete Code Example
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy(lesson.codeExample, 'example')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#1E1B4B] px-3 py-1.5 rounded-xl border border-[#E5E7EB] hover:bg-slate-50 transition-colors"
              >
                {copiedKey === 'example' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedKey === 'example' ? 'Copied' : 'Copy Code'}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenInPlayground(lesson.courseId, lesson.codeExample)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#5B21B6] hover:bg-[#4C1D95] px-3.5 py-1.5 rounded-xl transition-colors"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Try in Playground</span>
              </button>
            </div>
          </div>
          <pre className="bg-[#1E1B4B] text-indigo-50 font-mono text-xs sm:text-sm p-4 rounded-xl overflow-x-auto leading-relaxed">
            <code>{lesson.codeExample}</code>
          </pre>
        </div>

        <div>
          <h3 className="text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-[#5B21B6]" />
            Expected Output
          </h3>
          <pre className="bg-[#FAFBFD] border border-[#EAECEF] text-[#1E1B4B] font-mono text-xs sm:text-sm p-4 rounded-xl overflow-x-auto leading-relaxed">
            {lesson.expectedOutput}
          </pre>
        </div>
      </section>

      {/* Real-World Applications & Common Mistakes */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#EAECEF] rounded-2xl p-6 shadow-xs">
          <h2 className="font-display text-base font-bold text-[#1E1B4B] mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-[#5B21B6]" />
            Real-World Applications
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            {lesson.realWorldApps.map((app, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#5B21B6] font-bold">·</span>
                <span>{app}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-[#EAECEF] rounded-2xl p-6 shadow-xs">
          <h2 className="font-display text-base font-bold text-[#1E1B4B] mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            Common Mistakes to Avoid
          </h2>
          <div className="space-y-3">
            {lesson.commonMistakes.map((m, idx) => (
              <div key={idx} className="text-xs sm:text-sm leading-relaxed">
                <p className="font-semibold text-[#1E1B4B]">{m.mistake}</p>
                <p className="text-slate-600 mt-0.5">{m.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hands-On Practice Exercise */}
      <section className="bg-white border border-[#EAECEF] rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-[#1E1B4B]">Practice Exercise</h2>
            <p className="text-sm text-slate-600 mt-1">{lesson.practiceExercise.prompt}</p>
          </div>
          <button
            type="button"
            onClick={() => onOpenInPlayground(lesson.courseId, lesson.practiceExercise.starterCode)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#4C1D95] bg-[#EDE9FE] hover:bg-[#DDD6FE] rounded-xl transition-colors whitespace-nowrap"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Open Starter in Playground</span>
          </button>
        </div>

        <pre className="bg-[#FAFBFD] border border-[#EAECEF] text-[#1E1B4B] font-mono text-xs sm:text-sm p-4 rounded-xl overflow-x-auto">
          <code>{lesson.practiceExercise.starterCode}</code>
        </pre>

        <div>
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="text-xs font-semibold text-[#5B21B6] hover:text-[#4C1D95] underline underline-offset-4"
          >
            {showHint ? 'Hide Solution Hint' : 'Show Solution Hint'}
          </button>
          {showHint && (
            <p className="mt-2 text-xs sm:text-sm text-slate-700 bg-[#F5F3FF] border border-indigo-100 rounded-xl p-3.5">
              {lesson.practiceExercise.solutionHint}
            </p>
          )}
        </div>
      </section>

      {/* Knowledge-Check Quiz */}
      <section className="bg-white border border-[#EAECEF] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1E1B4B] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#5B21B6]" />
              Knowledge-Check Quiz
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Score 66% or higher to pass · +15 XP on first pass
              {isQuizPassedPreviously ? ' · Already passed' : ''}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {lesson.quiz.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            return (
              <div key={q.id} className="pt-4 border-t border-slate-100 first:border-t-0 first:pt-0">
                <p className="text-sm font-semibold text-[#1E1B4B] mb-3">
                  {qIdx + 1}. {q.question}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const isCorrectOpt = optIdx === q.correctIndex;
                    let styleClass =
                      'border-[#EAECEF] bg-white text-slate-700 hover:bg-[#FAFBFD]';

                    if (quizSubmitted) {
                      if (isCorrectOpt) {
                        styleClass = 'border-emerald-300 bg-emerald-50 text-emerald-900';
                      } else if (isSelected && !isCorrectOpt) {
                        styleClass = 'border-red-300 bg-red-50 text-red-900';
                      }
                    } else if (isSelected) {
                      styleClass = 'border-[#5B21B6] bg-[#EDE9FE] text-[#4C1D95] font-medium';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition-colors flex items-center justify-between gap-3 ${styleClass}`}
                      >
                        <span>{opt}</span>
                        {quizSubmitted && isCorrectOpt && (
                          <span className="text-xs font-semibold text-emerald-700 shrink-0">
                            Correct
                          </span>
                        )}
                        {quizSubmitted && isSelected && !isCorrectOpt && (
                          <span className="text-xs font-semibold text-red-700 shrink-0">
                            Incorrect
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <p className="mt-2.5 text-xs text-slate-600 bg-[#FAFBFD] border border-[#EAECEF] rounded-xl p-3">
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {actionError && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
            {actionError}
          </div>
        )}

        {quizResult && (
          <div
            className={`p-4 rounded-xl border text-sm flex flex-wrap items-center justify-between gap-3 ${
              quizResult.passed
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            <div>
              <p className="font-semibold">
                {quizResult.passed ? 'Assessment Passed' : 'Review Recommended'} ·{' '}
                <span className="tabular-nums">
                  {quizResult.score}/{quizResult.total} ({quizResult.percentage}%)
                </span>
              </p>
              <p className="text-xs mt-0.5">
                {quizResult.xpGained > 0
                  ? `Earned +${quizResult.xpGained} XP.`
                  : quizResult.alreadyRewarded
                  ? 'First-pass XP reward already recorded.'
                  : 'Score at least 66% to earn +15 XP.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleRetryQuiz}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-slate-300 rounded-xl text-slate-800 hover:bg-slate-50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry Quiz</span>
            </button>
          </div>
        )}

        {!quizSubmitted && (
          <div className="flex justify-end">
            <button
              type="button"
              disabled={submittingQuiz}
              onClick={handleSubmitQuiz}
              className="px-5 py-2.5 bg-[#1E1B4B] hover:bg-[#312E81] disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              {submittingQuiz ? 'Grading...' : 'Check Answers'}
            </button>
          </div>
        )}
      </section>

      {/* Bottom Lesson Completion & Navigation Bar */}
      <section className="bg-white border border-[#EAECEF] rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <button
          type="button"
          disabled={!prev}
          onClick={() => prev && onSelectLesson(prev.id)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#E5E7EB] rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous Lesson</span>
        </button>

        <button
          type="button"
          disabled={isCompleted || completing}
          onClick={handleMarkComplete}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
            isCompleted
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-800 cursor-default'
              : 'bg-[#5B21B6] hover:bg-[#4C1D95] text-white disabled:opacity-60'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>
            {completing
              ? 'Saving Progress...'
              : isCompleted
              ? 'Lesson Completed (+25 XP Earned)'
              : 'Mark as Complete (+25 XP)'}
          </span>
        </button>

        <button
          type="button"
          disabled={!next}
          onClick={() => next && onSelectLesson(next.id)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#E5E7EB] rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors"
        >
          <span>Next Lesson</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
}
