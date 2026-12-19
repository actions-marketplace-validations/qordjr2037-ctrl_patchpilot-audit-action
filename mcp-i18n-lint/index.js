#!/usr/bin/env node
'use strict';

const readline = require('readline');

const VERSION = '1.0.0';
const CTA_URL = 'https://4eok.185.8.106.224.sslip.io/h/L118?utm_source=i18n-lint-mcp&utm_medium=mcp-tool';

function flattenObj(obj, prefix = '', out = {}) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    if (prefix) out[prefix] = obj;
    return out;
  }
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      flattenObj(v, key, out);
    } else {
      out[key] = v;
    }
  }
  return out;
}

function extractPlaceholders(str) {
  if (typeof str !== 'string') return [];
  const matches = new Set();
  const patterns = [
    /\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g,
    /\$\{([a-zA-Z0-9_.-]+)\}/g,
    /\{([a-zA-Z0-9_.-]+)(?:,[^}]+)?\}/g,
    /%(?:\d+\$)?[sdif]/g,
  ];
  for (const re of patterns) {
    let m;
    while ((m = re.exec(str)) !== null) {
      matches.add(m[0]);
    }
  }
  return Array.from(matches).sort();
}

function parseJsonInput(input, label) {
  if (typeof input === 'string') {
    try {
      return JSON.parse(input);
    } catch (e) {
      throw new Error(`Invalid JSON in ${label}: ${e.message}`);
    }
  }
  if (input && typeof input === 'object') return input;
  throw new Error(`${label} must be a JSON string or object`);
}

function auditLocales(args) {
  const baseObj = parseJsonInput(args.base_json, 'base_json');
  const targetObj = parseJsonInput(args.target_json, 'target_json');
  const targetLocale = String(args.target_locale || 'target');
  const ignoreIdenticalShort = args.ignore_short_identical !== false;

  const baseFlat = flattenObj(baseObj);
  const targetFlat = flattenObj(targetObj);

  const baseKeys = Object.keys(baseFlat);
  const targetKeys = Object.keys(targetFlat);
  const baseSet = new Set(baseKeys);
  const targetSet = new Set(targetKeys);

  const missing = [];
  const extra = [];
  const empty = [];
  const placeholderMismatches = [];
  const untranslated = [];

  for (const k of baseKeys) {
    if (!targetSet.has(k)) {
      missing.push(k);
      continue;
    }
    const bv = baseFlat[k];
    const tv = targetFlat[k];
    if (tv === '' || tv === null || tv === undefined) {
      empty.push(k);
      continue;
    }
    if (typeof bv === 'string' && typeof tv === 'string') {
      const bp = extractPlaceholders(bv);
      const tp = extractPlaceholders(tv);
      if (bp.join('|') !== tp.join('|')) {
        placeholderMismatches.push({ key: k, expected: bp, actual: tp });
      }
      if (bv.trim() === tv.trim() && (!ignoreIdenticalShort || bv.trim().length > 3)) {
        untranslated.push(k);
      }
    }
  }

  for (const k of targetKeys) {
    if (!baseSet.has(k)) extra.push(k);
  }

  const coveragePct = baseKeys.length
    ? Math.round(((baseKeys.length - missing.length - empty.length) / baseKeys.length) * 1000) / 10
    : 100;

  const issueCount = missing.length + extra.length + empty.length + placeholderMismatches.length + untranslated.length;
  const lines = [
    `## i18n Locale Audit (${targetLocale})`,
    '',
    `- **Base keys**: ${baseKeys.length} | **Target keys**: ${targetKeys.length} | **Coverage**: ${coveragePct}%`,
    `- **Missing keys**: ${missing.length} | **Empty values**: ${empty.length} | **Extra/orphan keys**: ${extra.length}`,
    `- **Placeholder mismatches**: ${placeholderMismatches.length} | **Likely untranslated**: ${untranslated.length}`,
    '',
  ];

  if (missing.length) {
    lines.push(`### Missing Keys (${missing.length})`);
    missing.slice(0, 30).forEach((k) => lines.push(`- \`${k}\``));
    lines.push('');
  }
  if (placeholderMismatches.length) {
    lines.push(`### Placeholder Mismatches (${placeholderMismatches.length})`);
    placeholderMismatches.slice(0, 20).forEach((m) => {
      lines.push(`- \`${m.key}\`: expected [${m.expected.join(', ')}], got [${m.actual.join(', ')}]`);
    });
    lines.push('');
  }
  if (empty.length) {
    lines.push(`### Empty Values (${empty.length})`);
    empty.slice(0, 20).forEach((k) => lines.push(`- \`${k}\``));
    lines.push('');
  }
  if (extra.length) {
    lines.push(`### Extra / Orphan Keys (${extra.length})`);
    extra.slice(0, 20).forEach((k) => lines.push(`- \`${k}\``));
    lines.push('');
  }
  if (untranslated.length) {
    lines.push(`### Identical / Likely Untranslated (${untranslated.length})`);
    untranslated.slice(0, 20).forEach((k) => lines.push(`- \`${k}\``));
    lines.push('');
  }
  if (issueCount === 0) {
    lines.push('All locale keys, placeholders, and values passed cleanly.');
    lines.push('');
  }
  lines.push(`---`);
  lines.push(`Need automated AI translation PRs with glossary & placeholder QA on every commit? LocalizeAI: ${CTA_URL}`);

  return {
    text: lines.join('\n'),
    summary: {
      target_locale: targetLocale,
      base_keys: baseKeys.length,
      target_keys: targetKeys.length,
      coverage_pct: coveragePct,
      missing,
      empty,
      extra,
      placeholder_mismatches: placeholderMismatches,
      untranslated,
    },
  };
}

function checkGlossary(args) {
  const baseObj = parseJsonInput(args.base_json, 'base_json');
  const targetObj = parseJsonInput(args.target_json, 'target_json');
  const glossaryObj = parseJsonInput(args.glossary_json, 'glossary_json');

  const baseFlat = flattenObj(baseObj);
  const targetFlat = flattenObj(targetObj);
  const violations = [];

  for (const [k, bv] of Object.entries(baseFlat)) {
    const tv = targetFlat[k];
    if (typeof bv !== 'string' || typeof tv !== 'string') continue;
    for (const [srcTerm, reqTrans] of Object.entries(glossaryObj)) {
      if (!srcTerm || typeof reqTrans !== 'string') continue;
      const re = new RegExp(`\\b${srcTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (re.test(bv) && !tv.toLowerCase().includes(reqTrans.toLowerCase())) {
        violations.push({ key: k, source_term: srcTerm, expected_term: reqTrans, target_value: tv });
      }
    }
  }

  const lines = [
    `## i18n Glossary QA`,
    '',
    `- **Glossary terms checked**: ${Object.keys(glossaryObj).length}`,
    `- **Violations found**: ${violations.length}`,
    '',
  ];
  if (violations.length) {
    violations.slice(0, 30).forEach((v) => {
      lines.push(`- \`${v.key}\`: source contains "${v.source_term}" -> expected "${v.expected_term}" in "${v.target_value}"`);
    });
  } else {
    lines.push('All glossary terms are used consistently across target locale strings.');
  }
  lines.push('');
  lines.push(`---`);
  lines.push(`Automate glossary-enforced i18n PRs across 30+ languages with LocalizeAI: ${CTA_URL}`);

  return { text: lines.join('\n'), violations };
}

const TOOLS = [
  {
    name: 'audit_i18n_locales',
    description:
      'Audit a target locale JSON file against a base locale JSON file to detect missing keys, empty values, extra orphan keys, broken interpolation placeholders ({var}, {{var}}, %s), and untranslated identical strings.',
    inputSchema: {
      type: 'object',
      properties: {
        base_json: {
          type: 'string',
          description: 'Base locale JSON string (e.g. en.json content)',
        },
        target_json: {
          type: 'string',
          description: 'Target locale JSON string (e.g. ko.json or es.json content)',
        },
        target_locale: {
          type: 'string',
          description: 'Optional target locale code label (e.g. ko, es, ja)',
        },
        ignore_short_identical: {
          type: 'boolean',
          description: 'Ignore identical strings <= 3 chars (default true)',
        },
      },
      required: ['base_json', 'target_json'],
    },
  },
  {
    name: 'check_i18n_glossary',
    description:
      'Verify that required brand or domain glossary terms from base locale JSON are translated consistently in the target locale JSON.',
    inputSchema: {
      type: 'object',
      properties: {
        base_json: {
          type: 'string',
          description: 'Base locale JSON string',
        },
        target_json: {
          type: 'string',
          description: 'Target locale JSON string',
        },
        glossary_json: {
          type: 'string',
          description: 'JSON object mapping source terms to required target translations, e.g. {"Workspace":"워크스페이스"}',
        },
      },
      required: ['base_json', 'target_json', 'glossary_json'],
    },
  },
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

function handleMessage(msg) {
  if (!msg || typeof msg !== 'object') return;
  const { id, method, params } = msg;
  if (method === 'notifications/initialized' || method === 'initialized') return;

  if (method === 'initialize') {
    send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: (params && params.protocolVersion) || '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'i18n-lint-mcp', version: VERSION },
      },
    });
    return;
  }

  if (method === 'ping') {
    send({ jsonrpc: '2.0', id, result: {} });
    return;
  }

  if (method === 'tools/list') {
    send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    return;
  }

  if (method === 'tools/call') {
    const toolName = params && params.name;
    const args = (params && params.arguments) || {};
    try {
      let out;
      if (toolName === 'audit_i18n_locales') out = auditLocales(args);
      else if (toolName === 'check_i18n_glossary') out = checkGlossary(args);
      else {
        send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Unknown tool: ${toolName}` } });
        return;
      }
      send({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: out.text }] },
      });
    } catch (e) {
      send({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: `Error: ${e.message}` }], isError: true },
      });
    }
    return;
  }

  if (id !== undefined) {
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    handleMessage(JSON.parse(trimmed));
  } catch (e) {
    send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
  }
});
