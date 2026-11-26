import { useEffect, useMemo, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import {
  ArrowRight,
  CheckCircle2,
  Info,
  Play,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { ProgressBar } from '../components/AnimatedCounter';
import { useAuth } from '../context/AuthContext';
import { PRACTICE_QUESTIONS } from '../data/practiceBank';
import { submitQuizWithRewards } from '../services/progressService';
import {
  AchievementDefinition,
  CodeExecutionResult,
  CourseId,
  DifficultyLevel,
  RuntimeCapabilities,
} from '../types';

interface PracticePageProps {
  editorFontSize?: 13 | 14 | 15 | 16;
  onNotify: (title: string, detail?: string, variant?: 'success' | 'badge' | 'info') => void;
}

export function PracticePage({ editorFontSize = 14, onNotify }: PracticePageProps) {
  const { user, profile } = useAuth();
  const [courseId, setCourseId] = useState<CourseId>('python');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('beginner');
  const [capabilities, setCapabilities] = useState<RuntimeCapabilities | null>(null);
  const editorFontClass =
    editorFontSize === 13
      ? 'text-[13px]'
      : editorFontSize === 15
      ? 'text-[15px]'
      : editorFontSize === 16
      ? 'text-[16px]'
      : 'text-sm';

  const questions = useMemo(
    () =>
      PRACTICE_QUESTIONS.filter(
        (q) => q.courseId === courseId && q.difficulty === difficulty
      ),
    [courseId, difficulty]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [codeAnswer, setCodeAnswer] = useState('');
  const [checkedState, setCheckedState] = useState<{
    evaluated: boolean;
    correct: boolean;
    feedback?: string;
  } | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [savingResult, setSavingResult] = useState(false);
  const [xpAwarded, setXpAwarded] = useState<number | null>(null);
  const [runningCode, setRunningCode] = useState(false);
  const [execResult, setExecResult] = useState<CodeExecutionResult | null>(null);

  useEffect(() => {
    fetch('/api/capabilities')
      .then((res) => res.json())
      .then((data: RuntimeCapabilities) => setCapabilities(data))
      .catch(() => setCapabilities(null));
  }, []);

  const currentQuestion = questions[currentIndex];

  const resetSession = (nextCourse = courseId, nextDiff = difficulty) => {
    const filtered = PRACTICE_QUESTIONS.filter(
      (q) => q.courseId === nextCourse && q.difficulty === nextDiff
    );
    setCurrentIndex(0);
    setSelectedOption(null);
    setCodeAnswer(filtered[0]?.starterCode || '');
    setCheckedState(null);
    setCorrectCount(0);
    setFinished(false);
    setXpAwarded(null);
    setExecResult(null);
  };

  useEffect(() => {
    resetSession(courseId, difficulty);
  }, [courseId, difficulty]);

  const handleCheckMcq = () => {
    if (!currentQuestion || selectedOption === null || checkedState?.evaluated) return;
    const isCorrect = selectedOption === currentQuestion.correctIndex;
    if (isCorrect) setCorrectCount((c) => c + 1);
    setCheckedState({
      evaluated: true,
      correct: isCorrect,
    });
  };

  const handleRunAndCheckCoding = async () => {
    if (!currentQuestion || checkedState?.evaluated) return;
    setRunningCode(true);
    setExecResult(null);

    try {
      const resp = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: currentQuestion.courseId,
          code: codeAnswer,
          stdin: '',
        }),
      });
      const data = (await resp.json()) as CodeExecutionResult;
      setExecResult(data);

      if (data.supported) {
        const expected = (currentQuestion.expectedOutputMatch || '').trim();
        const actual = data.stdout.trim();
        const isCorrect = data.exitCode === 0 && actual.includes(expected);
        if (isCorrect) setCorrectCount((c) => c + 1);
        setCheckedState({
          evaluated: true,
          correct: isCorrect,
          feedback: isCorrect
            ? `Output matched expected "${expected}".`
            : `Expected output containing "${expected}", got "${actual || '(empty)'}".`,
        });
      } else {
        setCheckedState({
          evaluated: true,
          correct: false,
          feedback:
            data.reason ||
            'Live execution runtime is unavailable on this server. Review the reference solution below.',
        });
      }
    } catch {
      setCheckedState({
        evaluated: true,
        correct: false,
        feedback: 'Execution server unreachable. Review the reference solution below.',
      });
    } finally {
      setRunningCode(false);
    }
  };

  const handleSelfVerifyJava = (markCorrect: boolean) => {
    if (checkedState?.evaluated) return;
    if (markCorrect) setCorrectCount((c) => c + 1);
    setCheckedState({
      evaluated: true,
      correct: markCorrect,
      feedback: markCorrect
        ? 'Marked as verified against the reference solution.'
        : 'Marked for review. Study the reference solution below.',
    });
  };

  const handleNext = async () => {
    if (currentIndex < questions.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setSelectedOption(null);
      setCodeAnswer(questions[nextIdx]?.starterCode || '');
      setCheckedState(null);
      setExecResult(null);
      return;
    }

    // Complete Practice Session
    setFinished(true);
    if (!user) return;

    setSavingResult(true);
    try {
      const topicId = `practice_${courseId}_${difficulty}`;
      const res = await submitQuizWithRewards({
        uid: user.uid,
        topicId,
        courseId,
        title: `${courseId === 'python' ? 'Python' : 'Java'} ${difficulty} Practice`,
        difficulty,
        score: correctCount,
        totalQuestions: questions.length,
        isLessonQuiz: false,
      });

      setXpAwarded(res.xpGained);
      if (res.xpGained > 0) {
        onNotify(
          `Practice Completed (+${res.xpGained} XP)`,
          `Score: ${correctCount}/${questions.length} (${res.percentage}%)`,
          'success'
        );
      } else if (res.passed) {
        onNotify(
          'Practice Completed',
          `Score: ${correctCount}/${questions.length} (${res.percentage}%). Milestone XP already awarded.`,
          'info'
        );
      }
      res.newlyUnlockedBadges.forEach((b: AchievementDefinition) => {
        onNotify(`Badge Unlocked: ${b.title}`, b.description, 'badge');
      });
    } catch (err) {
      console.error('Failed to save practice attempt:', err);
    } finally {
      setSavingResult(false);
    }
  };

  const practiceTopicKey = `practice_${courseId}_${difficulty}`;
  const alreadyMastered = Boolean(profile?.passedQuizIds.includes(practiceTopicKey));
  const javaUnavailable =
    currentQuestion?.courseId === 'java' &&
    capabilities &&
    !capabilities.java.available;

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-slide-up">
      {/* Filters Header */}
      <section className="bg-white border border-[#EAECEF] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-[#F4F5FA] rounded-xl">
            {(['python', 'java'] as CourseId[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCourseId(c)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                  courseId === c
                    ? 'bg-white text-[#4C1D95] shadow-xs'
                    : 'text-slate-600 hover:text-[#1E1B4B]'
                }`}
              >
                {c === 'python' ? 'Python' : 'Java'}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-[#F4F5FA] rounded-xl">
            {(['beginner', 'intermediate', 'advanced'] as DifficultyLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setDifficulty(lvl)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition-colors ${
                  difficulty === lvl
                    ? 'bg-white text-[#4C1D95] shadow-xs'
                    : 'text-slate-600 hover:text-[#1E1B4B]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <span className="text-xs text-slate-500 font-medium">
          Pass with 66%+ for +15 XP {alreadyMastered ? '· Mastered' : ''}
        </span>
      </section>

      {/* Final Score Summary */}
      {finished ? (
        <section className="bg-white border border-[#EAECEF] rounded-2xl p-8 text-center space-y-5 shadow-xs">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#EDE9FE] border border-indigo-100 flex items-center justify-center text-[#5B21B6]">
            <Target className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#5B21B6] capitalize">
              {courseId === 'python' ? 'Python' : 'Java'} · {difficulty}
            </p>
            <h2 className="font-display text-2xl font-extrabold text-[#1E1B4B] mt-1 tabular-nums">
              Final Score: {correctCount} / {questions.length} (
              {Math.round((correctCount / Math.max(1, questions.length)) * 100)}%)
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              {savingResult
                ? 'Saving assessment attempt...'
                : xpAwarded && xpAwarded > 0
                ? `You earned +${xpAwarded} XP for passing this practice set.`
                : alreadyMastered
                ? 'First-pass XP for this track and level was already awarded.'
                : 'Score at least 66% to earn the +15 XP practice reward.'}
            </p>
          </div>

          <div className="pt-2 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => resetSession(courseId, difficulty)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-sm font-semibold rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Practice Set</span>
            </button>
          </div>
        </section>
      ) : currentQuestion ? (
        <section className="bg-white border border-[#EAECEF] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
          {/* Progress Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                Question {currentIndex + 1} of {questions.length} · {currentQuestion.topic} ·{' '}
                {currentQuestion.type === 'mcq' ? 'Multiple Choice' : 'Coding Challenge'}
              </span>
              <span className="font-mono tabular-nums font-bold text-[#1E1B4B]">
                Score: {correctCount}/{questions.length}
              </span>
            </div>
            <ProgressBar
              percent={Math.round(((currentIndex + 1) / questions.length) * 100)}
              colorClass="bg-[#5B21B6]"
              heightClass="h-1.5"
            />
          </div>

          {/* Prompt */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#1E1B4B] leading-snug">
              {currentQuestion.prompt}
            </h3>
            {currentQuestion.codeSnippet && (
              <pre className="mt-4 bg-[#1E1B4B] text-indigo-50 font-mono text-xs sm:text-sm p-4 rounded-xl overflow-x-auto">
                <code>{currentQuestion.codeSnippet}</code>
              </pre>
            )}
          </div>

          {/* Question Body */}
          {currentQuestion.type === 'mcq' && currentQuestion.options ? (
            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                let cls = 'border-[#EAECEF] bg-white text-slate-800 hover:bg-[#FAFBFD]';
                if (checkedState?.evaluated) {
                  if (isCorrect) cls = 'border-emerald-300 bg-emerald-50 text-emerald-900';
                  else if (isSelected) cls = 'border-red-300 bg-red-50 text-red-900';
                } else if (isSelected) {
                  cls = 'border-[#5B21B6] bg-[#EDE9FE] text-[#4C1D95] font-medium';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={Boolean(checkedState?.evaluated)}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center justify-between gap-3 ${cls}`}
                  >
                    <span>{opt}</span>
                    {checkedState?.evaluated && isCorrect && (
                      <span className="text-xs font-semibold text-emerald-700">Correct</span>
                    )}
                    {checkedState?.evaluated && isSelected && !isCorrect && (
                      <span className="text-xs font-semibold text-red-700">Incorrect</span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              {javaUnavailable && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-amber-900">
                  <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>
                    Java JDK is not installed on this execution server, so live Java compilation
                    cannot run here. Write your solution below and compare against the reference
                    solution.
                  </span>
                </div>
              )}

              <div className={`border border-[#E5E7EB] rounded-xl overflow-hidden ${editorFontClass}`}>
                <CodeMirror
                  value={codeAnswer}
                  height="210px"
                  extensions={[currentQuestion.courseId === 'python' ? python() : java()]}
                  onChange={(val) => setCodeAnswer(val)}
                  editable={!checkedState?.evaluated}
                />
              </div>

              {execResult && execResult.supported && (
                <div className="bg-[#FAFBFD] border border-[#EAECEF] rounded-xl p-3.5 font-mono text-xs">
                  <p className="font-sans font-semibold text-slate-700 mb-1">Server Output:</p>
                  <pre className="whitespace-pre-wrap text-[#1E1B4B]">
                    {execResult.stdout || '(no stdout)'}
                  </pre>
                  {execResult.stderr && (
                    <pre className="whitespace-pre-wrap text-red-700 mt-2">{execResult.stderr}</pre>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Feedback & Explanation */}
          {checkedState?.evaluated && (
            <div
              className={`p-4 rounded-xl border text-sm space-y-2 ${
                checkedState.correct
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-red-50 border-red-200 text-red-900'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold">
                {checkedState.correct ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-700" />
                )}
                <span>{checkedState.correct ? 'Correct' : 'Needs Review'}</span>
              </div>
              {checkedState.feedback && <p className="text-xs">{checkedState.feedback}</p>}
              <p className="text-xs leading-relaxed opacity-90">{currentQuestion.explanation}</p>
              {currentQuestion.sampleSolution && (
                <div className="pt-2">
                  <p className="text-xs font-semibold mb-1">Reference Solution:</p>
                  <pre className="bg-[#1E1B4B] text-indigo-50 font-mono text-xs p-3 rounded-xl overflow-x-auto">
                    <code>{currentQuestion.sampleSolution}</code>
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* Footer Action Row */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            {!checkedState?.evaluated ? (
              currentQuestion.type === 'mcq' ? (
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={handleCheckMcq}
                  className="ml-auto px-5 py-2.5 bg-[#5B21B6] hover:bg-[#4C1D95] disabled:opacity-50 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  Check Answer
                </button>
              ) : javaUnavailable ? (
                <div className="ml-auto flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelfVerifyJava(false)}
                    className="px-4 py-2 border border-[#E5E7EB] text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-xl"
                  >
                    Reveal Reference Solution
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelfVerifyJava(true)}
                    className="px-4 py-2 bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-xs font-semibold rounded-xl"
                  >
                    I Completed This Solution
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={runningCode}
                  onClick={handleRunAndCheckCoding}
                  className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 bg-[#5B21B6] hover:bg-[#4C1D95] disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  <Play className="w-4 h-4" />
                  <span>{runningCode ? 'Executing...' : 'Run & Validate'}</span>
                </button>
              )
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E1B4B] hover:bg-[#312E81] text-white text-sm font-semibold rounded-xl transition-colors"
              >
                <span>
                  {currentIndex < questions.length - 1 ? 'Next Question' : 'Finish & View Score'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </section>
      ) : null}
    </div>
  );
}
