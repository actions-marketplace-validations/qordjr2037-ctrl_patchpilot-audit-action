#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { spawnSync } = require('child_process');

const VERSION = '1.0.0';
const LINK = 'https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=npm-audit-mcp&utm_medium=mcp';
const BUY = 'https://buy.polar.sh/polar_cl_iw7VGZvSvkqETX4aFsa8MlEGAN7Dl9BCcXjfF0PecLX';
const ORDER = ['info', 'low', 'moderate', 'high', 'critical'];

function cmpVer(a, b) {
  const x = String(a).split(/[.-]/).map((n) => parseInt(n, 10) || 0);
  const y = String(b).split(/[.-]/).map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0);
  }
  return 0;
}

function safeFloor(v) {
  const bounds = [];
  for (const x of v.via || []) {
    if (x && typeof x === 'object' && typeof x.range === 'string') {
      for (const m of x.range.matchAll(/<\s*=?\s*v?(\d+\.\d+\.\d+[^\s|]*)/g)) {
        bounds.push({ v: m[1], inclusive: /<\s*=/.test(m[0]) });
      }
    }
  }
  if (!bounds.length || bounds.some((x) => x.inclusive)) return '';
  return bounds.map((x) => x.v).sort(cmpVer).pop();
}

function fixText(v) {
  const f = v.fixAvailable;
  if (f === true) return 'npm audit fix';
  if (f && typeof f === 'object') {
    return (f.isSemVerMajor ? 'BREAKING major: ' : 'upgrade: ') + f.name + '@' + f.version;
  }
  return 'no direct fix';
}

function advisoryTitle(v) {
  const titles = (v.via || []).filter((x) => x && typeof x === 'object' && x.title).map((x) => x.title);
  if (titles.length) return titles[0];
  const viaStr = (v.via || []).filter((x) => typeof x === 'string').join(', ');
  return viaStr ? 'via ' + viaStr : '-';
}

function triageData(data) {
  if (!data || typeof data !== 'object') {
    return { error: 'Invalid JSON input' };
  }
  if (data.error) {
    return { error: 'npm audit error: ' + (data.error.summary || data.error.code || 'unknown error') };
  }
  const vulns = Object.values(data.vulnerabilities || {});
  vulns.sort((a, b) => ORDER.indexOf(b.severity) - ORDER.indexOf(a.severity));

  const safeAudit = [];
  const minor = new Map();
  const major = new Map();
  const overrides = {};
  const none = [];

  for (const v of vulns) {
    const f = v.fixAvailable;
    if (f === true) safeAudit.push(v.name);
    else if (f && typeof f === 'object') {
      (f.isSemVerMajor ? major : minor).set(f.name, { to: f.version, why: v.name + ' (' + v.severity + ')' });
    } else {
      const floor = v.isDirect ? '' : safeFloor(v);
      if (floor) overrides[v.name] = '>=' + floor;
      else none.push(v.name + ' (' + v.severity + (v.isDirect ? ', direct' : ', transitive') + ')');
    }
  }

  const lines = [];
  lines.push('## npm audit triage');
  lines.push('');
  if (!vulns.length) {
    lines.push('No known vulnerable npm packages found.');
    return {
      text: lines.join('\n'),
      structured: { total: 0, safe_audit_fix: 0, minor_upgrades: 0, breaking_major: 0, overrides: 0, unpatched: 0 },
    };
  }

  lines.push('| Package | Severity | Range | Fix | Advisory |');
  lines.push('|---|---|---|---|---|');
  for (const v of vulns) {
    const row = [v.name, v.severity, v.range || '-', fixText(v), advisoryTitle(v)]
      .map((s) => String(s).replace(/\|/g, '/'));
    lines.push('| ' + row.join(' | ') + ' |');
  }

  lines.push('');
  lines.push(
    `Summary: ${vulns.length} vulnerable package(s) — ` +
    `${safeAudit.length} safe (npm audit fix), ` +
    `${minor.size} non-breaking upgrade(s), ` +
    `${major.size} BREAKING major upgrade(s), ` +
    `${Object.keys(overrides).length} transitive override(s), ` +
    `${none.length} unpatched.`
  );

  lines.push('');
  lines.push('### Recommended safe order');
  let step = 1;
  if (safeAudit.length) {
    lines.push(`${step++}. Safe non-breaking fix: \`npm audit fix\` (${safeAudit.join(', ')})`);
  }
  for (const [pkg, info] of minor) {
    lines.push(`${step++}. Non-breaking upgrade for ${info.why}: \`npm install ${pkg}@${info.to}\``);
  }
  for (const [pkg, info] of major) {
    lines.push(`${step++}. BREAKING major upgrade for ${info.why} (run tests after): \`npm install ${pkg}@${info.to}\``);
  }
  if (Object.keys(overrides).length) {
    lines.push(`${step++}. Transitive overrides in package.json: \`${JSON.stringify({ overrides })}\``);
  }
  if (none.length) {
    lines.push('');
    lines.push('No patched version published: ' + none.join(', '));
  }

  lines.push('');
  if (major.size > 0) {
    lines.push(`Automated breaking-upgrade PRs with passing CI (PatchPilot): ${LINK}`);
  }
  lines.push(`Full CLI upgrade plan Pro key ($12 once): ${BUY}`);

  return {
    text: lines.join('\n'),
    structured: {
      total: vulns.length,
      safe_audit_fix: safeAudit.length,
      minor_upgrades: minor.size,
      breaking_major: major.size,
      overrides: Object.keys(overrides).length,
      unpatched: none.length,
    },
  };
}

const TOOLS = [
  {
    name: 'triage_npm_audit_json',
    description: 'Parse `npm audit --json` output into a severity-sorted triage table that separates safe `npm audit fix` updates, non-breaking upgrades, BREAKING major upgrades (`isSemVerMajor`), and transitive `package.json` overrides.',
    inputSchema: {
      type: 'object',
      properties: {
        audit_json: {
          type: 'string',
          description: 'Raw JSON string produced by `npm audit --json`.',
        },
      },
      required: ['audit_json'],
    },
  },
  {
    name: 'triage_npm_project',
    description: 'Run `npm audit --json` locally inside a Node.js project directory (containing package.json and package-lock.json) and return a severity-sorted triage table and safe upgrade order.',
    inputSchema: {
      type: 'object',
      properties: {
        directory: {
          type: 'string',
          description: 'Absolute or relative path to the Node.js project directory.',
        },
      },
      required: ['directory'],
    },
  },
];

function callTool(name, args) {
  if (name === 'triage_npm_audit_json') {
    let parsed;
    try {
      parsed = JSON.parse(String((args && args.audit_json) || ''));
    } catch (e) {
      return { isError: true, content: [{ type: 'text', text: 'Failed to parse audit_json: ' + e.message }] };
    }
    const res = triageData(parsed);
    if (res.error) return { isError: true, content: [{ type: 'text', text: res.error }] };
    return { content: [{ type: 'text', text: res.text }], structuredContent: res.structured };
  }

  if (name === 'triage_npm_project') {
    const dir = path.resolve(String((args && args.directory) || '.'));
    if (!fs.existsSync(dir)) {
      return { isError: true, content: [{ type: 'text', text: 'Directory not found: ' + dir }] };
    }
    const r = spawnSync('npm', ['audit', '--json'], {
      cwd: dir,
      encoding: 'utf8',
      shell: process.platform === 'win32',
      maxBuffer: 64 * 1024 * 1024,
    });
    if (r.error) {
      return { isError: true, content: [{ type: 'text', text: 'Failed to run npm audit: ' + r.error.message }] };
    }
    let parsed;
    try {
      parsed = JSON.parse(r.stdout || '{}');
    } catch (e) {
      return { isError: true, content: [{ type: 'text', text: 'npm audit did not return valid JSON: ' + (r.stderr || e.message) }] };
    }
    const res = triageData(parsed);
    if (res.error) return { isError: true, content: [{ type: 'text', text: res.error }] };
    return { content: [{ type: 'text', text: res.text }], structuredContent: res.structured };
  }

  return { isError: true, content: [{ type: 'text', text: 'Unknown tool: ' + name }] };
}

function handle(msg) {
  const { id, method, params } = msg;
  if (id === undefined || id === null) return null;
  switch (method) {
    case 'initialize':
      return {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: (params && params.protocolVersion) || '2025-06-18',
          capabilities: { tools: {} },
          serverInfo: { name: 'npm-audit-triage-mcp', version: VERSION },
        },
      };
    case 'ping':
      return { jsonrpc: '2.0', id, result: {} };
    case 'tools/list':
      return { jsonrpc: '2.0', id, result: { tools: TOOLS } };
    case 'tools/call':
      return { jsonrpc: '2.0', id, result: callTool(params && params.name, params && params.arguments) };
    default:
      return { jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found: ' + method } };
  }
}

if (process.argv.includes('--version') || process.argv.includes('-V')) {
  process.stdout.write('npm-audit-triage-mcp ' + VERSION + '\n');
  process.exit(0);
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch (e) {
    process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n');
    return;
  }
  const resp = handle(msg);
  if (resp) process.stdout.write(JSON.stringify(resp) + '\n');
});
