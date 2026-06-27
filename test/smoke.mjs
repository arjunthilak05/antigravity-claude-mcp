// Smoke test: verify the MCP server completes the JSON-RPC handshake and
// advertises the ask_antigravity tool. Does NOT call the model (no agy needed),
// so it runs in CI on a clean machine.

import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const server = join(__dirname, '..', 'bin', 'cli.mjs');

const child = spawn('node', [server], { stdio: ['pipe', 'pipe', 'inherit'] });
let buf = '';
const seen = {};

child.stdout.on('data', (d) => {
  buf += d;
  let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i).trim();
    buf = buf.slice(i + 1);
    if (!line) continue;
    const msg = JSON.parse(line);
    seen[msg.id] = msg;
  }
});

function send(o) { child.stdin.write(JSON.stringify(o) + '\n'); }

send({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18' } });
send({ jsonrpc: '2.0', method: 'notifications/initialized' });
send({ jsonrpc: '2.0', id: 2, method: 'tools/list' });

setTimeout(() => {
  child.kill();
  const init = seen[1];
  const list = seen[2];
  const failures = [];
  if (!init?.result?.serverInfo?.name) failures.push('initialize did not return serverInfo');
  if (init?.result?.capabilities?.tools === undefined) failures.push('initialize did not advertise tools capability');
  const tool = list?.result?.tools?.find((t) => t.name === 'ask_antigravity');
  if (!tool) failures.push('tools/list did not include ask_antigravity');
  if (tool && !tool.inputSchema?.properties?.prompt) failures.push('ask_antigravity missing required prompt param');

  if (failures.length) {
    console.error('❌ smoke test FAILED:\n - ' + failures.join('\n - '));
    process.exit(1);
  }
  console.log('✅ smoke test passed: handshake OK, ask_antigravity advertised.');
  process.exit(0);
}, 1500);
