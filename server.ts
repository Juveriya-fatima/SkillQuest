import { execFile, spawn } from 'child_process';
import express from 'express';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface RuntimeStatus {
  available: boolean;
  version?: string;
  reason?: string;
}

const runtimeCapabilities: {
  python: RuntimeStatus;
  java: RuntimeStatus;
} = {
  python: { available: false },
  java: { available: false },
};

async function detectRuntimes() {
  try {
    const { stdout, stderr } = await execFileAsync('python3', ['--version'], { timeout: 3000 });
    runtimeCapabilities.python = {
      available: true,
      version: (stdout || stderr).trim(),
    };
  } catch {
    runtimeCapabilities.python = {
      available: false,
      reason: 'Python 3 interpreter is not installed on this server.',
    };
  }

  try {
    const { stdout, stderr } = await execFileAsync('javac', ['-version'], { timeout: 3000 });
    await execFileAsync('java', ['-version'], { timeout: 3000 });
    runtimeCapabilities.java = {
      available: true,
      version: (stdout || stderr).trim(),
    };
  } catch {
    runtimeCapabilities.java = {
      available: false,
      reason:
        'Java JDK (javac / java) is not installed in this server environment. Python 3 executes natively; Java execution requires a JDK runtime.',
    };
  }
}

interface ExecResult {
  supported: boolean;
  stdout: string;
  stderr: string;
  exitCode: number | null;
  timedOut: boolean;
  executionTimeMs: number;
  reason?: string;
}

function runProcess(
  command: string,
  args: string[],
  cwd: string,
  stdinData: string,
  timeoutMs: number
): Promise<{ stdout: string; stderr: string; exitCode: number | null; timedOut: boolean }> {
  return new Promise((resolve) => {
    const child = spawn(command, args, {
      cwd,
      env: {
        PATH: process.env.PATH || '/usr/local/bin:/usr/bin:/bin',
        LANG: 'C.UTF-8',
        PYTHONIOENCODING: 'utf-8',
        PYTHONDONTWRITEBYTECODE: '1',
      },
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    let stdout = '';
    let stderr = '';
    let timedOut = false;
    const MAX_BYTES = 64 * 1024;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill('SIGKILL');
    }, timeoutMs);

    child.stdout.on('data', (chunk: Buffer) => {
      if (stdout.length < MAX_BYTES) {
        stdout += chunk.toString('utf8').slice(0, MAX_BYTES - stdout.length);
      }
    });

    child.stderr.on('data', (chunk: Buffer) => {
      if (stderr.length < MAX_BYTES) {
        stderr += chunk.toString('utf8').slice(0, MAX_BYTES - stderr.length);
      }
    });

    child.on('error', (err) => {
      clearTimeout(timer);
      resolve({
        stdout,
        stderr: stderr || err.message,
        exitCode: 1,
        timedOut,
      });
    });

    child.on('close', (code) => {
      clearTimeout(timer);
      resolve({
        stdout,
        stderr,
        exitCode: code,
        timedOut,
      });
    });

    if (stdinData) {
      child.stdin.write(stdinData);
    }
    child.stdin.end();
  });
}

async function executeCode(
  language: 'python' | 'java',
  code: string,
  stdinData: string
): Promise<ExecResult> {
  if (language === 'python') {
    if (!runtimeCapabilities.python.available) {
      return {
        supported: false,
        stdout: '',
        stderr: '',
        exitCode: null,
        timedOut: false,
        executionTimeMs: 0,
        reason: runtimeCapabilities.python.reason,
      };
    }

    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sq-py-'));
    const scriptPath = path.join(tempDir, 'main.py');
    const startedAt = Date.now();
    try {
      fs.writeFileSync(scriptPath, code, 'utf8');
      const result = await runProcess('python3', ['-I', scriptPath], tempDir, stdinData, 5000);
      return {
        supported: true,
        stdout: result.stdout,
        stderr: result.timedOut
          ? `${result.stderr}\nExecution timed out after 5 seconds.`.trim()
          : result.stderr,
        exitCode: result.exitCode,
        timedOut: result.timedOut,
        executionTimeMs: Date.now() - startedAt,
      };
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  }

  // Java execution path (only when JDK is present on host)
  if (!runtimeCapabilities.java.available) {
    return {
      supported: false,
      stdout: '',
      stderr: '',
      exitCode: null,
      timedOut: false,
      executionTimeMs: 0,
      reason: runtimeCapabilities.java.reason,
    };
  }

  const classMatch = code.match(/public\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
  const className = classMatch ? classMatch[1] : 'Main';
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sq-java-'));
  const sourcePath = path.join(tempDir, `${className}.java`);
  const startedAt = Date.now();
  try {
    fs.writeFileSync(sourcePath, code, 'utf8');
    const compileResult = await runProcess('javac', [sourcePath], tempDir, '', 10000);
    if (compileResult.exitCode !== 0 || compileResult.timedOut) {
      return {
        supported: true,
        stdout: compileResult.stdout,
        stderr: compileResult.timedOut
          ? 'Compilation timed out after 10 seconds.'
          : compileResult.stderr,
        exitCode: compileResult.exitCode,
        timedOut: compileResult.timedOut,
        executionTimeMs: Date.now() - startedAt,
      };
    }
    const runResult = await runProcess('java', ['-Xmx128m', '-cp', tempDir, className], tempDir, stdinData, 5000);
    return {
      supported: true,
      stdout: runResult.stdout,
      stderr: runResult.timedOut
        ? `${runResult.stderr}\nExecution timed out after 5 seconds.`.trim()
        : runResult.stderr,
      exitCode: runResult.exitCode,
      timedOut: runResult.timedOut,
      executionTimeMs: Date.now() - startedAt,
    };
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

async function startServer() {
  await detectRuntimes();

  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', runtimes: runtimeCapabilities });
  });

  app.get('/api/capabilities', (_req, res) => {
    res.json(runtimeCapabilities);
  });

  app.post('/api/execute', async (req, res) => {
    const { language, code, stdin } = req.body ?? {};
    if (language !== 'python' && language !== 'java') {
      res.status(400).json({ error: 'Unsupported language. Choose python or java.' });
      return;
    }
    if (typeof code !== 'string' || code.trim().length === 0) {
      res.status(400).json({ error: 'Code input cannot be empty.' });
      return;
    }
    if (code.length > 25000) {
      res.status(400).json({ error: 'Code exceeds 25,000 character limit.' });
      return;
    }
    const stdinStr = typeof stdin === 'string' ? stdin.slice(0, 4000) : '';

    try {
      const result = await executeCode(language, code, stdinStr);
      res.json(result);
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Unexpected execution failure.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`SkillQuest server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
