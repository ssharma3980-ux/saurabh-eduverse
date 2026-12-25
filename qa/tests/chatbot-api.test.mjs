// The AI helper must refuse other websites. No AI provider is contacted here.
import test from 'node:test'; import assert from 'node:assert/strict'; import { spawn } from 'node:child_process'; import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
const PORT = 8143, U = `http://127.0.0.1:${PORT}/api/chatbot.php?op=chat`;
const post = o => fetch(U, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(o ? { Origin: o } : {}) }, body: '{"messages":[{"role":"user","content":"hi"}]}' }).then(r => r.status);
test('chatbot refuses requests from other websites', async t => {
  const p = spawn('php', ['-S', `127.0.0.1:${PORT}`, 'qa/router.php'], { stdio: 'ignore', env: { ...process.env, EDUVERSE_DATA_DIR: mkdtempSync(join(tmpdir(), 'cb')) } }); t.after(() => p.kill());
  for (let i = 0; i < 50; i++) { try { await fetch(U); break; } catch { await new Promise(r => setTimeout(r, 100)); } }
  assert.equal(await post('https://evil.example'), 403); assert.equal(await post('null'), 403);
  assert.notEqual(await post(`http://127.0.0.1:${PORT}`), 403); assert.notEqual(await post(''), 403);
});
