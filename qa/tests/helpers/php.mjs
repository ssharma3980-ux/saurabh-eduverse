// Starts PHP's built-in server on a free port with throw-away data folders, for the endpoint tests.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import net from 'node:net';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const freePort = () => new Promise(r => { const s = net.createServer().listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => r(p)); }); });

export async function startPhp() {
  const data = mkdtempSync(join(tmpdir(), 'ev-data-')), eclass = mkdtempSync(join(tmpdir(), 'ev-eclass-')), port = await freePort();
  const env = { ...process.env, EDUVERSE_DATA_DIR: data, ECLASS_DATA_DIR: eclass, PHP_CLI_SERVER_WORKERS: '6' };
  delete env.GEMINI_API_KEY;
  // sendmail_path is a no-op so that no test can ever send a real email.
  const p = spawn('php', ['-d', 'sendmail_path=/bin/true', '-S', '127.0.0.1:' + port, '-t', ROOT], { env, stdio: 'ignore', detached: true });
  const base = 'http://127.0.0.1:' + port;
  for (let i = 0; i < 60; i++) { try { await fetch(base + '/robots.txt'); break; } catch { await new Promise(r => setTimeout(r, 50)); } }
  return { base, data, eclass, stop() { try { process.kill(-p.pid); } catch {} rmSync(data, { recursive: true, force: true }); rmSync(eclass, { recursive: true, force: true }); } };
}
