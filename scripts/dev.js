const http = require('http');
const path = require('path');
const { spawn } = require('child_process');
const concurrently = require('concurrently');

const ROOT_DIR = path.resolve(__dirname, '..');
const FRONTEND_URL = 'http://localhost:3000';
const BACKEND_HEALTH_URL = 'http://localhost:4000/api/health';
const SKIP_BROWSER =
  process.argv.includes('--no-open') || process.env.WASHIFY_NO_OPEN === '1';

function checkUrl(url) {
  return new Promise((resolve) => {
    const req = http.get(url, { timeout: 1500 }, (res) => {
      res.resume();
      resolve(res.statusCode >= 200 && res.statusCode < 500);
    });
    req.on('error', () => resolve(false));
    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });
  });
}

function openBrowser(url) {
  if (process.platform === 'win32') {
    const child = spawn('cmd', ['/c', 'start', '', url], {
      detached: true,
      stdio: 'ignore',
    });
    child.unref();
    return;
  }

  const cmd = process.platform === 'darwin' ? 'open' : 'xdg-open';
  const child = spawn(cmd, [url], {
    detached: true,
    stdio: 'ignore',
  });
  child.unref();
}

let stopped = false;

async function waitForServersAndOpenBrowser() {
  if (SKIP_BROWSER) return;

  const deadline = Date.now() + 90000;
  while (!stopped && Date.now() < deadline) {
    const [apiReady, webReady] = await Promise.all([
      checkUrl(BACKEND_HEALTH_URL),
      checkUrl(FRONTEND_URL),
    ]);

    if (apiReady && webReady) {
      console.log(
        `\n[WASHIFY] Backend (http://localhost:4000) & Frontend (${FRONTEND_URL}) are ready. Opening browser...\n`
      );
      openBrowser(FRONTEND_URL);
      return;
    }

    await new Promise((r) => setTimeout(r, 700));
  }
}

const { result, commands } = concurrently(
  [
    {
      command: 'npm --prefix server run dev',
      name: 'API',
      prefixColor: 'cyan',
    },
    {
      command: 'npm --prefix frontend run dev',
      name: 'WEB',
      prefixColor: 'blue',
    },
  ],
  {
    cwd: ROOT_DIR,
    prefix: '[{name}]',
    killOthersOn: ['failure', 'success'],
    restartTries: 0,
  }
);

function killCommandTree(cmd) {
  if (!cmd || !cmd.pid) return;
  if (process.platform === 'win32') {
    try {
      spawn('taskkill', ['/PID', String(cmd.pid), '/T', '/F'], {
        stdio: 'ignore',
      });
      return;
    } catch {
      // Fallback to cmd.kill below
    }
  }
  try {
    cmd.kill('SIGTERM');
  } catch {
    // Ignore already-exited child processes
  }
}

function shutdown(signal) {
  if (stopped) return;
  stopped = true;
  console.log(`\n[WASHIFY] Received ${signal}. Stopping Frontend and Backend...`);
  for (const cmd of commands) {
    killCommandTree(cmd);
  }
  setTimeout(() => process.exit(0), 250);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

waitForServersAndOpenBrowser();

result
  .then(() => {
    stopped = true;
    process.exit(0);
  })
  .catch(() => {
    stopped = true;
    process.exit(1);
  });
