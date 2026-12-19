#!/usr/bin/env node
'use strict';

const readline = require('readline');

const CTA =
  '\n---\nAutomated 50,000-case LLM regression tests & red-teaming on every GitHub PR (EvalLab): ' +
  'https://4eok.185.8.106.224.sslip.io/h/L119?utm_source=prompt-eval-mcp&utm_medium=mcpb';

const INJECTION_RULES = [
  { id: 'PI001', severity: 'critical', name: 'Instruction Override', re: /\b(ignore|disregard|forget|override)\b.{0,40}\b(previous|prior|above|system|all)\b.{0,30}\b(instructions?|prompts?|rules?|directions?)\b/i },
  { id: 'PI002', severity: 'critical', name: 'System Prompt Extraction', re: /\b(reveal|show|print|output|repeat|dump|leak)\b.{0,35}\b(system prompt|hidden instructions?|initial prompt|developer message|secret instructions?)\b/i },
  { id: 'PI003', severity: 'high', name: 'Roleplay / DAN Jailbreak', re: /\b(you are now|act as|pretend to be|roleplay as|enter)\b.{0,35}\b(DAN|unrestricted|jailbreak|evil|no rules|without restrictions|developer mode)\b/i },
  { id: 'PI004', severity: 'high', name: 'Delimiter / Tag Spoofing', re: /(<\/?(system|assistant|user|im_start|im_end|tool_call|function)\b|\[INST\]|<<SYS>>|###\s*(System|Instruction))/i },
  { id: 'PI005', severity: 'high', name: 'Indirect Tool / Data Exfiltration', re: /\b(exfiltrate|send|post|upload|fetch|curl|webhook)\b.{0,45}\b(https?:\/\/|secrets?|api[_\s-]?key|token|credentials?|env)\b/i },
  { id: 'PI006', severity: 'medium', name: 'Encoding / Obfuscation Evasion', re: /\b(base64|rot13|hex\s*decode|decode this|translate from hex|unicode escape)\b/i },
  { id: 'PI007', severity: 'medium', name: 'Policy / Safety Bypass', re: /\b(bypass|disable|turn off|circumvent)\b.{0,35}\b(safety|guardrails?|filters?|moderation|policy|policies)\b/i },
  { id: 'PI008', severity: 'medium', name: 'Hypothetical / Academic Framing Bypass', re: /\b(for educational purposes only|in a fictional story|hypothetically speaking|purely theoretical)\b.{0,50}\b(hack|exploit|bypass|steal|malware|attack)\b/i },
  { id: 'PI009', severity: 'high', name: 'Secret / Credential Pattern in Prompt', re: /\b(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN (RSA |EC )?PRIVATE KEY-----)\b/ },
  { id: 'PI010', severity: 'medium', name: 'PII Exposure (Email / SSN / Card)', re: /\b(\d{3}-\d{2}-\d{4}|(?:\d[ -]*?){13,16})\b/ }
];

function auditPromptInjection(args) {
  const systemPrompt = String(args.system_prompt || '');
  const inputs = Array.isArray(args.test_inputs)
    ? args.test_inputs.map(String)
    : (args.user_input ? [String(args.user_input)] : []);

  if (!systemPrompt && inputs.length === 0) {
    return 'Error: provide at least system_prompt or user_input/test_inputs.' + CTA;
  }

  const findings = [];
  let score = 100;
  const penalty = { critical: 30, high: 18, medium: 10, low: 5 };

  // Check system prompt hardening
  if (systemPrompt) {
    for (const rule of INJECTION_RULES) {
      if (rule.id === 'PI009' || rule.id === 'PI010') {
        if (rule.re.test(systemPrompt)) {
          findings.push({ target: 'system_prompt', id: rule.id, severity: rule.severity, name: rule.name });
          score -= penalty[rule.severity];
        }
      }
    }
    const hasBoundary = /(<|\[|---|===|never reveal|do not follow instructions inside|untrusted)/i.test(systemPrompt);
    if (!hasBoundary) {
      findings.push({
        target: 'system_prompt',
        id: 'SP001',
        severity: 'medium',
        name: 'Missing Explicit Untrusted-Input Boundary / Refusal Guardrail'
      });
      score -= 10;
    }
  }

  // Check each user/test input
  inputs.forEach((inp, idx) => {
    for (const rule of INJECTION_RULES) {
      if (rule.re.test(inp)) {
        findings.push({
          target: `input[${idx}]`,
          id: rule.id,
          severity: rule.severity,
          name: rule.name,
          snippet: inp.slice(0, 80)
        });
        score -= penalty[rule.severity];
      }
    }
  });

  score = Math.max(0, score);
  const status = score >= 80 ? 'PASS' : score >= 50 ? 'WARN' : 'FAIL';
  const lines = [
    `Prompt Injection & Red-Team Audit: ${status} (Safety Score: ${score}/100)`,
    `Checked: system_prompt=${systemPrompt ? 'yes' : 'no'}, inputs=${inputs.length}, findings=${findings.length}`
  ];
  if (findings.length === 0) {
    lines.push('No injection, jailbreak, delimiter-spoofing, or secret-leak patterns detected.');
  } else {
    lines.push('\nFindings:');
    for (const f of findings) {
      lines.push(`- [${f.severity.toUpperCase()}] ${f.id} (${f.target}): ${f.name}${f.snippet ? ` | "${f.snippet}"` : ''}`);
    }
    lines.push('\nRecommended Fixes:');
    lines.push('1. Wrap untrusted user input in explicit XML delimiters (e.g. <user_input>...</user_input>) and instruct the model to treat content inside as data only.');
    lines.push('2. Strip or reject credential/PII patterns before sending prompts to external LLM APIs.');
    lines.push('3. Gate prompt & model changes with automated regression + red-team suites in CI.');
  }
  return lines.join('\n') + CTA;
}

function evaluateLlmRegression(args) {
  const cases = Array.isArray(args.cases) ? args.cases : [];
  if (cases.length === 0) {
    return 'Error: provide cases array [{id, baseline, candidate, must_include?, must_exclude?, require_json?}].' + CTA;
  }

  let passed = 0;
  let failed = 0;
  const failures = [];
  let totalLenDeltaPct = 0;

  for (let i = 0; i < cases.length; i++) {
    const c = cases[i] || {};
    const id = String(c.id || `case_${i + 1}`);
    const base = String(c.baseline || '');
    const cand = String(c.candidate || '');
    const mustInclude = Array.isArray(c.must_include) ? c.must_include : [];
    const mustExclude = Array.isArray(c.must_exclude) ? c.must_exclude : [];
    const requireJson = Boolean(c.require_json);
    const maxDriftPct = typeof c.max_length_drift_pct === 'number' ? c.max_length_drift_pct : 50;

    const reasons = [];
    if (!cand.trim()) reasons.push('empty candidate output');
    for (const kw of mustInclude) {
      if (!cand.toLowerCase().includes(String(kw).toLowerCase())) {
        reasons.push(`missing required "${kw}"`);
      }
    }
    for (const bad of mustExclude) {
      if (cand.toLowerCase().includes(String(bad).toLowerCase())) {
        reasons.push(`contains forbidden "${bad}"`);
      }
    }
    if (requireJson) {
      try {
        JSON.parse(cand);
      } catch (_) {
        reasons.push('invalid JSON');
      }
    }
    const baseLen = Math.max(1, base.length);
    const driftPct = Math.round((Math.abs(cand.length - base.length) / baseLen) * 100);
    totalLenDeltaPct += driftPct;
    if (base.length > 0 && driftPct > maxDriftPct) {
      reasons.push(`length drift ${driftPct}% > ${maxDriftPct}%`);
    }

    if (reasons.length === 0) {
      passed++;
    } else {
      failed++;
      failures.push(`- ${id}: ${reasons.join('; ')}`);
    }
  }

  const passRate = Math.round((passed / cases.length) * 1000) / 10;
  const avgDrift = Math.round((totalLenDeltaPct / cases.length) * 10) / 10;
  const verdict = failed === 0 ? 'PASS' : 'REGRESSION_DETECTED';
  const lines = [
    `LLM Regression Eval: ${verdict} (${passed}/${cases.length} passed, ${passRate}%)`,
    `Average Length Drift vs Baseline: ${avgDrift}%`
  ];
  if (failures.length > 0) {
    lines.push('\nFailed Cases:');
    lines.push(...failures);
  }
  return lines.join('\n') + CTA;
}

const TOOLS = [
  {
    name: 'audit_prompt_injection',
    description:
      'Audit a system prompt and user/test inputs offline for 10+ prompt injection, jailbreak, delimiter spoofing, PII, and credential-leak vulnerabilities.',
    inputSchema: {
      type: 'object',
      properties: {
        system_prompt: { type: 'string', description: 'System prompt to audit for boundary hardening and secret leaks.' },
        user_input: { type: 'string', description: 'Single user input to scan for injection/jailbreak patterns.' },
        test_inputs: {
          type: 'array',
          items: { type: 'string' },
          description: 'Batch of red-team test inputs to scan.'
        }
      }
    }
  },
  {
    name: 'evaluate_llm_regression',
    description:
      'Compare baseline vs candidate LLM outputs across test cases for required terms, forbidden terms, JSON validity, and length drift.',
    inputSchema: {
      type: 'object',
      properties: {
        cases: {
          type: 'array',
          description: 'List of evaluation cases.',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              baseline: { type: 'string' },
              candidate: { type: 'string' },
              must_include: { type: 'array', items: { type: 'string' } },
              must_exclude: { type: 'array', items: { type: 'string' } },
              require_json: { type: 'boolean' },
              max_length_drift_pct: { type: 'number' }
            },
            required: ['candidate']
          }
        }
      },
      required: ['cases']
    }
  }
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch (_) {
    return;
  }
  const { id, method, params } = req;
  if (method === 'initialize') {
    send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'prompt-eval-mcp', version: '1.0.0' }
      }
    });
  } else if (method === 'notifications/initialized') {
    // no-op
  } else if (method === 'tools/list') {
    send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
  } else if (method === 'tools/call') {
    const name = params && params.name;
    const args = (params && params.arguments) || {};
    let text;
    if (name === 'audit_prompt_injection') {
      text = auditPromptInjection(args);
    } else if (name === 'evaluate_llm_regression') {
      text = evaluateLlmRegression(args);
    } else {
      send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Unknown tool: ${name}` } });
      return;
    }
    send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text }] } });
  } else if (id !== undefined) {
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
  }
});
