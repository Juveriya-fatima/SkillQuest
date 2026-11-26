import { useEffect, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import {
  AlertCircle,
  Check,
  Copy,
  Eraser,
  Info,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { CodeExecutionResult, CourseId, RuntimeCapabilities } from '../types';

export const DEFAULT_EXAMPLES: Record<CourseId, string> = {
  python: `# SkillQuest Python Playground
def fibonacci(n):
    seq = [0, 1]
    while len(seq) < n:
        seq.append(seq[-1] + seq[-2])
    return seq[:n]

terms = fibonacci(8)
print("Fibonacci(8):", terms)
print("Sum:", sum(terms))
`,
  java: `// SkillQuest Java Playground
public class Main {
    public static void main(String[] args) {
        int[] scores = {85, 92, 78, 96};
        int sum = 0;
        for (int s : scores) {
            sum += s;
        }
        double average = (double) sum / scores.length;
        System.out.printf("Average Score: %.1f%n", average);
    }
}
`,
};

interface PlaygroundPageProps {
  initialLanguage?: CourseId;
  initialCode?: string;
  editorFontSize?: 13 | 14 | 15 | 16;
}

export function PlaygroundPage({
  initialLanguage = 'python',
  initialCode,
  editorFontSize = 14,
}: PlaygroundPageProps) {
  const [language, setLanguage] = useState<CourseId>(initialLanguage);
  const [code, setCode] = useState<string>(initialCode || DEFAULT_EXAMPLES[initialLanguage]);
  const [stdinText, setStdinText] = useState('');
  const [capabilities, setCapabilities] = useState<RuntimeCapabilities | null>(null);
  const editorFontClass =
    editorFontSize === 13
      ? 'text-[13px]'
      : editorFontSize === 15
      ? 'text-[15px]'
      : editorFontSize === 16
      ? 'text-[16px]'
      : 'text-sm';
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<CodeExecutionResult | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialCode !== undefined) {
      setLanguage(initialLanguage);
      setCode(initialCode);
      setResult(null);
      setApiError(null);
    }
  }, [initialLanguage, initialCode]);

  useEffect(() => {
    fetch('/api/capabilities')
      .then((res) => res.json())
      .then((data: RuntimeCapabilities) => setCapabilities(data))
      .catch(() => {
        setCapabilities(null);
      });
  }, []);

  const handleLanguageChange = (nextLang: CourseId) => {
    setLanguage(nextLang);
    setCode(DEFAULT_EXAMPLES[nextLang]);
    setResult(null);
    setApiError(null);
  };

  const handleRun = async () => {
    if (!code.trim()) {
      setApiError('Write some code before running.');
      return;
    }
    setRunning(true);
    setApiError(null);
    setResult(null);

    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language, code, stdin: stdinText }),
      });
      const data = await response.json();
      if (!response.ok) {
        setApiError(data.error || 'Execution request failed.');
      } else {
        setResult(data as CodeExecutionResult);
      }
    } catch {
      setApiError('Could not reach the execution server.');
    } finally {
      setRunning(false);
    }
  };

  const handleClear = () => {
    setCode('');
    setResult(null);
    setApiError(null);
  };

  const handleReset = () => {
    setCode(DEFAULT_EXAMPLES[language]);
    setStdinText('');
    setResult(null);
    setApiError(null);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setApiError('Clipboard copy failed.');
    }
  };

  const activeRuntime = capabilities ? capabilities[language] : null;

  return (
    <div className="space-y-6 animate-fade-slide-up">
      {/* Header & Controls */}
      <div className="bg-white border border-[#EAECEF] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-[#F4F5FA] rounded-xl">
            {(['python', 'java'] as CourseId[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => handleLanguageChange(lang)}
                className={`px-4 py-1.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  language === lang
                    ? 'bg-white text-[#4C1D95] shadow-xs'
                    : 'text-slate-600 hover:text-[#1E1B4B]'
                }`}
              >
                {lang === 'python' ? 'Python' : 'Java'}
              </button>
            ))}
          </div>

          {activeRuntime && (
            <span className="text-xs text-slate-500 font-medium">
              {activeRuntime.available
                ? `Runtime: ${activeRuntime.version}`
                : 'Runtime unavailable on this server'}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-[#E5E7EB] hover:bg-slate-50 rounded-xl transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-[#E5E7EB] hover:bg-slate-50 rounded-xl transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Example</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-[#E5E7EB] hover:bg-slate-50 rounded-xl transition-colors"
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>

          <button
            type="button"
            disabled={running}
            onClick={handleRun}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#5B21B6] hover:bg-[#4C1D95] disabled:opacity-60 rounded-xl transition-colors whitespace-nowrap shadow-sm shadow-indigo-950/15"
          >
            <Play className="w-4 h-4" />
            <span>{running ? 'Running...' : 'Run Code'}</span>
          </button>
        </div>
      </div>

      {/* Honest Runtime Notice if Java JDK is not configured */}
      {activeRuntime && !activeRuntime.available && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
          <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Execution Infrastructure Notice</p>
            <p className="mt-0.5 leading-relaxed text-amber-800">{activeRuntime.reason}</p>
          </div>
        </div>
      )}

      {/* Editor + Console Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Code Editor */}
        <div className="lg:col-span-3 bg-white border border-[#EAECEF] rounded-2xl overflow-hidden flex flex-col shadow-xs">
          <div className="px-4 py-2.5 bg-[#FAFBFD] border-b border-[#EAECEF] flex items-center justify-between text-xs text-slate-600">
            <span className="font-mono font-semibold text-[#1E1B4B]">
              {language === 'python' ? 'main.py' : 'Main.java'}
            </span>
            <span className="tabular-nums">{code.split('\n').length} lines</span>
          </div>
          <div className={editorFontClass}>
            <CodeMirror
              value={code}
              height="420px"
              extensions={[language === 'python' ? python() : java()]}
              onChange={(val) => setCode(val)}
              basicSetup={{
                lineNumbers: true,
                highlightActiveLineGutter: true,
                foldGutter: true,
                autocompletion: true,
                bracketMatching: true,
              }}
            />
          </div>
        </div>

        {/* Stdin + Real Execution Output */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="bg-white border border-[#EAECEF] rounded-2xl p-4 shadow-xs">
            <label
              htmlFor="playground-stdin"
              className="block text-xs font-bold text-[#1E1B4B] mb-2"
            >
              Standard Input (stdin)
            </label>
            <textarea
              id="playground-stdin"
              rows={3}
              value={stdinText}
              onChange={(e) => setStdinText(e.target.value)}
              placeholder="Optional input lines passed to input() or Scanner..."
              className="w-full font-mono text-xs p-2.5 border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5B21B6]/15 focus:border-[#5B21B6] resize-none"
            />
          </div>

          <div className="flex-1 bg-white border border-[#EAECEF] rounded-2xl overflow-hidden flex flex-col min-h-[290px] shadow-xs">
            <div className="px-4 py-2.5 bg-[#FAFBFD] border-b border-[#EAECEF] flex items-center justify-between text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-bold text-[#1E1B4B]">
                <Terminal className="w-3.5 h-3.5 text-[#5B21B6]" />
                Output Console
              </span>
              {result && result.supported && (
                <span className="font-mono tabular-nums text-slate-500">
                  Exit {result.exitCode ?? 0} · {result.executionTimeMs}ms
                </span>
              )}
            </div>

            <div className="flex-1 p-4 font-mono text-xs sm:text-sm overflow-auto">
              {apiError && (
                <div className="flex items-start gap-2 text-red-700">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{apiError}</span>
                </div>
              )}

              {!apiError && !result && !running && (
                <p className="text-slate-400 font-sans text-xs">
                  Click <strong>Run Code</strong> to execute your program on the server and inspect
                  real output.
                </p>
              )}

              {running && (
                <p className="text-blue-600 font-sans text-xs">Executing code on server...</p>
              )}

              {result && !result.supported && (
                <div className="font-sans text-xs sm:text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3 leading-relaxed">
                  {result.reason}
                </div>
              )}

              {result && result.supported && (
                <div className="space-y-3">
                  {result.stdout ? (
                    <pre className="whitespace-pre-wrap text-slate-900 leading-relaxed">
                      {result.stdout}
                    </pre>
                  ) : (
                    !result.stderr && (
                      <p className="text-slate-400 font-sans text-xs">
                        Program finished with no stdout output.
                      </p>
                    )
                  )}

                  {result.stderr && (
                    <pre className="whitespace-pre-wrap text-red-700 bg-red-50 border border-red-200 rounded-lg p-3 leading-relaxed">
                      {result.stderr}
                    </pre>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
