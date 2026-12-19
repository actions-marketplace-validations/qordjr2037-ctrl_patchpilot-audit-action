'use strict';
const { spawn } = require('child_process');
const path = require('path');

const child = spawn(process.execPath, [path.join(__dirname, 'index.js')], {
  stdio: ['pipe', 'pipe', 'inherit']
});

let buf = '';
const responses = [];

child.stdout.on('data', (chunk) => {
  buf += chunk.toString();
  let idx;
  while ((idx = buf.indexOf('\n')) !== -1) {
    const line = buf.slice(0, idx).trim();
    buf = buf.slice(idx + 1);
    if (line) responses.push(JSON.parse(line));
  }
});

const requests = [
  { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } } },
  { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} },
  {
    jsonrpc: '2.0',
    id: 3,
    method: 'tools/call',
    params: {
      name: 'triage_ci_log',
      arguments: {
        repo_name: 'acme/web',
        log_text: 'FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory\nProcess completed with exit code 137.\nError: ETIMEDOUT registry.npmjs.org'
      }
    }
  },
  {
    jsonrpc: '2.0',
    id: 4,
    method: 'tools/call',
    params: {
      name: 'lint_gha_workflow',
      arguments: {
        filename: '.github/workflows/ci.yml',
        yaml_text: 'name: CI\non: [push]\npermissions: write-all\njobs:\n  test:\n    runs-on: ubuntu-20.04\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm install && echo "${{ github.event.issue.title }}"'
      }
    }
  },
  { jsonrpc: '2.0', id: 5, method: 'ping', params: {} }
];

for (const req of requests) {
  child.stdin.write(JSON.stringify(req) + '\n');
}
child.stdin.end();

child.on('close', () => {
  if (responses.length !== 5) {
    console.error('Expected 5 responses, got', responses.length);
    process.exit(1);
  }
  const r2 = responses.find((r) => r.id === 2);
  const r3 = JSON.parse(responses.find((r) => r.id === 3).result.content[0].text);
  const r4 = JSON.parse(responses.find((r) => r.id === 4).result.content[0].text);
  if (r2.result.tools.length !== 2) throw new Error('Expected 2 tools');
  if (r3.findings_count < 2) throw new Error('Expected >=2 CI findings');
  if (r4.findings_count < 5) throw new Error('Expected >=5 GHA findings');
  console.log('ALL 5 JSON-RPC TESTS PASSED:', {
    tools: r2.result.tools.map((t) => t.name),
    ci_findings: r3.findings_count,
    gha_findings: r4.findings_count,
    gha_score: r4.health_score
  });
});
