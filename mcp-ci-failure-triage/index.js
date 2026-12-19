#!/usr/bin/env node
'use strict';

const readline = require('readline');

const CTA_URL = 'https://4eok.185.8.106.224.sslip.io/h/L112?utm_source=ci-failure-triage-mcp';
const WEB_TOOL_URL = 'https://qordjr2037-ctrl.github.io/patchpilot-audit-action/ci-failure-triage/';

const CI_LOG_RULES = [
  {
    id: 'CI001',
    category: 'OOM / Killed (Exit 137)',
    severity: 'critical',
    flaky_score: 35,
    retry_recommended: false,
    pattern: /(exit code 137|SIGKILL|JavaScript heap out of memory|FATAL ERROR:.*Allocation failed|Killed\s+.*(node|jest|vitest|webpack|tsc|python|pytest|cargo)|Out of memory)/i,
    root_cause: 'Runner exhausted RAM (GitHub standard 7GB runner or Node default 4GB heap limit).',
    fix: 'Set NODE_OPTIONS="--max-old-space-size=6144", cap test workers (--maxWorkers=2 or pytest -n 2), or shard the test matrix.'
  },
  {
    id: 'CI002',
    category: 'Flaky Network / Registry Timeout',
    severity: 'high',
    flaky_score: 92,
    retry_recommended: true,
    pattern: /(ETIMEDOUT|ECONNRESET|EAI_AGAIN|socket hang up|ENOTFOUND|ReadTimeoutError|502 Bad Gateway|503 Service Unavailable|504 Gateway Timeout|network timeout)/i,
    root_cause: 'Transient upstream registry, API, or DNS hiccup during CI run.',
    fix: 'Wrap network-dependent steps with nick-fields/retry@v3 (max_attempts: 3) and enable dependency caching (actions/cache or setup-node cache).'
  },
  {
    id: 'CI003',
    category: 'Dependency Lockfile Drift',
    severity: 'high',
    flaky_score: 5,
    retry_recommended: false,
    pattern: /(npm ERR!.*package-lock\.json|can only install packages when your package\.json and package-lock\.json|ERR_PNPM_OUTDATED_LOCKFILE|Your lockfile needs to be updated|Cargo\.lock needs to be updated|Poetry\.lock is out of date)/i,
    root_cause: 'Manifest (package.json/pyproject.toml/Cargo.toml) changed without regenerating the lockfile.',
    fix: 'Run `npm install --package-lock-only` (or `pnpm install`, `poetry lock`, `cargo update --workspace`) locally and commit the updated lockfile.'
  },
  {
    id: 'CI004',
    category: 'GitHub / Registry Rate Limit (403/429)',
    severity: 'high',
    flaky_score: 80,
    retry_recommended: true,
    pattern: /(API rate limit exceeded|HTTP 429|Too Many Requests|toomanyrequests: You have reached your pull rate limit|secondary rate limit)/i,
    root_cause: 'Unauthenticated API or Docker Hub pull hit shared GitHub Actions runner IP rate limits.',
    fix: 'Pass GITHUB_TOKEN in Authorization header, authenticate Docker pulls via docker/login-action, or mirror base images to ghcr.io.'
  },
  {
    id: 'CI005',
    category: 'Missing Secret or Env Variable',
    severity: 'critical',
    flaky_score: 5,
    retry_recommended: false,
    pattern: /(Missing required environment variable|Environment variable .* is not set|KeyError: ['"][A-Z0-9_]+['"]|Cannot read properties of undefined.*env|Invalid API key|401 Unauthorized)/i,
    root_cause: 'Required secret/env var is absent (common on fork PRs where repository secrets are withheld).',
    fix: 'Check Settings > Secrets and variables > Actions, guard fork PR steps with `if: github.event.pull_request.head.repo.full_name == github.repository`, or provide mock env defaults for unit tests.'
  },
  {
    id: 'CI006',
    category: 'Flaky Test Timeout / Async Race',
    severity: 'high',
    flaky_score: 88,
    retry_recommended: true,
    pattern: /(Exceeded timeout of \d+ ms|Test timed out in \d+ms|TimeoutError:.*waiting for selector|locator\.click: Timeout|page\.goto: Timeout|Async callback was not invoked within|flaky)/i,
    root_cause: 'Fixed sleep, slow cold start, or async race condition under parallel CI CPU contention.',
    fix: 'Replace fixed sleeps with deterministic waitFor assertions, isolate shared DB/port state, and quarantine flaky specs with retries: 2 while tracking flake rate.'
  },
  {
    id: 'CI007',
    category: 'Disk Space Exhausted (ENOSPC)',
    severity: 'critical',
    flaky_score: 40,
    retry_recommended: false,
    pattern: /(ENOSPC|No space left on device|System\.IO\.IOException: No space left)/i,
    root_cause: 'GitHub hosted runner (~14GB free) filled up with Docker layers, Android SDKs, or build artifacts.',
    fix: 'Free ~20GB before build using `jlumbroso/free-disk-space` or prune unused Docker/toolcache directories.'
  },
  {
    id: 'CI008',
    category: 'Runtime / Toolchain Version Mismatch',
    severity: 'high',
    flaky_score: 5,
    retry_recommended: false,
    pattern: /(The engine "node" is incompatible|Unsupported engine|requires Python >=|SyntaxError: Unexpected token|rustc .* is not supported|invalid target release|UnsupportedClassVersionError)/i,
    root_cause: 'CI runner default runtime differs from local development version.',
    fix: 'Pin exact versions via `.nvmrc`/`.python-version`/`rust-toolchain.toml` and reference them in `actions/setup-node` (`node-version-file`).'
  },
  {
    id: 'CI009',
    category: 'Port Conflict (EADDRINUSE)',
    severity: 'medium',
    flaky_score: 75,
    retry_recommended: true,
    pattern: /(EADDRINUSE|address already in use|Bind for 0\.0\.0\.0:\d+ failed)/i,
    root_cause: 'Previous test server or background service did not release port before next worker bound it.',
    fix: 'Bind ephemeral port `0` in test harnesses or tear down servers in `afterAll`/`finally` hooks.'
  },
  {
    id: 'CI010',
    category: 'TypeScript / Static Compile or Lint Failure',
    severity: 'medium',
    flaky_score: 0,
    retry_recommended: false,
    pattern: /(error TS\d{4}:|ESLint found \d+ error|ruff check.*Found \d+ error|mypy.*Found \d+ error|error\[E\d{4}\]:)/i,
    root_cause: 'Deterministic type-check, compiler, or linter violation introduced in PR diff.',
    fix: 'Run typecheck/lint locally before push or add a pre-commit hook; fix the reported file/line symbols.'
  },
  {
    id: 'CI011',
    category: 'Permission Denied / Token Scope (403)',
    severity: 'high',
    flaky_score: 5,
    retry_recommended: false,
    pattern: /(Resource not accessible by integration|Permission denied \(publickey\)|EACCES: permission denied|403 Forbidden.*actions)/i,
    root_cause: 'Workflow `permissions:` block lacks required scope (e.g. `contents: write`, `pull-requests: write`, `id-token: write`) or script lacks +x bit.',
    fix: 'Declare minimal required `permissions:` at job level and run `git update-index --chmod=+x <script>` for executable scripts.'
  },
  {
    id: 'CI012',
    category: 'Corrupted Dependency Cache',
    severity: 'medium',
    flaky_score: 70,
    retry_recommended: true,
    pattern: /(TAR_BAD_ARCHIVE|EINTEGRITY|sha512-.*integrity checksum failed|corrupted cache|ModuleNotFoundError:.*site-packages)/i,
    root_cause: 'Partial or stale CI cache restored after lockfile or OS image update.',
    fix: 'Bump cache key version prefix (e.g. `v2-${{ hashFiles(...) }}`) and delete corrupted cache via `gh cache delete`.'
  }
];

const GHA_LINT_RULES = [
  {
    id: 'GHA001',
    severity: 'high',
    title: 'Missing timeout-minutes on job',
    check: (yaml) => /jobs\s*:/i.test(yaml) && !/timeout-minutes\s*:/i.test(yaml),
    fix: 'Add `timeout-minutes: 15` to every job so hung/flaky tests do not burn 360 minutes of runner quota.'
  },
  {
    id: 'GHA002',
    severity: 'medium',
    title: 'Missing concurrency group with cancel-in-progress',
    check: (yaml) => !/concurrency\s*:/i.test(yaml),
    fix: 'Add `concurrency: { group: ${{ github.workflow }}-${{ github.ref }}, cancel-in-progress: true }` to cancel superseded PR runs.'
  },
  {
    id: 'GHA003',
    severity: 'critical',
    title: 'Overly broad permissions (write-all)',
    check: (yaml) => /permissions\s*:\s*write-all/i.test(yaml),
    fix: 'Replace `permissions: write-all` with least-privilege scopes such as `permissions: { contents: read }`.'
  },
  {
    id: 'GHA004',
    severity: 'critical',
    title: 'Potential script injection via untrusted github.event context',
    check: (yaml) => /\$\{\{\s*github\.event\.(issue\.title|issue\.body|pull_request\.title|pull_request\.body|comment\.body|head_commit\.message)/i.test(yaml),
    fix: 'Pass untrusted `github.event.*` values through an `env:` variable instead of interpolating directly in `run:`.'
  },
  {
    id: 'GHA005',
    severity: 'high',
    title: 'Third-party action not pinned to full 40-char commit SHA',
    check: (yaml) => {
      const uses = yaml.match(/uses\s*:\s*([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)@([^\s#]+)/g) || [];
      return uses.some((u) => {
        const ref = u.split('@')[1] || '';
        return !/^[0-9a-f]{40}$/i.test(ref);
      });
    },
    fix: 'Pin actions to a full 40-char commit SHA (e.g. `actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2`).'
  },
  {
    id: 'GHA006',
    severity: 'medium',
    title: 'Using `npm install` instead of deterministic `npm ci`',
    check: (yaml) => /\bnpm\s+install\b/i.test(yaml) && !/\bnpm\s+ci\b/i.test(yaml),
    fix: 'Use `npm ci` in CI for faster, reproducible installs locked to `package-lock.json`.'
  },
  {
    id: 'GHA007',
    severity: 'medium',
    title: 'No dependency cache configured for Node/Python/Rust',
    check: (yaml) => /(setup-node|setup-python|npm ci|pip install|cargo )/i.test(yaml) && !/(cache\s*:|actions\/cache|rust-cache)/i.test(yaml),
    fix: 'Enable built-in `cache: npm` / `cache: pip` on setup action or add `actions/cache@v4` to cut build times 40-70%.'
  },
  {
    id: 'GHA008',
    severity: 'critical',
    title: 'pull_request_target combined with PR head checkout',
    check: (yaml) => /pull_request_target/i.test(yaml) && /github\.event\.pull_request\.head\.(sha|ref)/i.test(yaml),
    fix: 'Never execute untrusted fork code under `pull_request_target` with secrets; split into `pull_request` + `workflow_run`.'
  },
  {
    id: 'GHA009',
    severity: 'critical',
    title: 'Possible hardcoded secret or token in workflow YAML',
    check: (yaml) => /(ghp_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,})/.test(yaml),
    fix: 'Move credentials to GitHub Actions Secrets and reference via `${{ secrets.MY_SECRET }}`.'
  },
  {
    id: 'GHA010',
    severity: 'low',
    title: 'Unpinned or deprecated runner image (ubuntu-18.04 / ubuntu-20.04 / macos-12)',
    check: (yaml) => /runs-on\s*:\s*(ubuntu-18\.04|ubuntu-20\.04|macos-12|windows-2019)/i.test(yaml),
    fix: 'Upgrade `runs-on:` to `ubuntu-24.04` (or `ubuntu-latest`) to avoid deprecation failures.'
  }
];

function triageCiLog(logText, repoName) {
  const text = String(logText || '');
  const lines = text.split(/\r?\n/);
  const matches = [];

  for (const rule of CI_LOG_RULES) {
    if (rule.pattern.test(text)) {
      const sampleLines = [];
      for (let i = 0; i < lines.length && sampleLines.length < 3; i++) {
        if (rule.pattern.test(lines[i])) {
          sampleLines.push(`L${i + 1}: ${lines[i].trim().slice(0, 160)}`);
        }
      }
      matches.push({
        id: rule.id,
        category: rule.category,
        severity: rule.severity,
        flaky_score: rule.flaky_score,
        retry_recommended: rule.retry_recommended,
        root_cause: rule.root_cause,
        fix: rule.fix,
        evidence: sampleLines
      });
    }
  }

  const maxFlaky = matches.length ? Math.max(...matches.map((m) => m.flaky_score)) : 0;
  const shouldRetry = matches.some((m) => m.retry_recommended);
  return {
    repo: repoName || 'unspecified',
    lines_scanned: lines.length,
    findings_count: matches.length,
    flaky_probability: maxFlaky,
    auto_retry_recommended: shouldRetry,
    findings: matches,
    summary: matches.length
      ? `Detected ${matches.length} CI failure pattern(s): ${matches.map((m) => m.category).join(', ')}.`
      : 'No known CI failure signature matched; inspect the last 30 lines of the failing step.',
    web_tool: WEB_TOOL_URL,
    upgrade_cta: `Automate CI failure triage, flaky test quarantine, and auto-fix PRs across your GitHub org with GreenBuild ($150/mo): ${CTA_URL}`
  };
}

function lintGhaWorkflow(yamlText, filename) {
  const text = String(yamlText || '');
  const findings = [];
  for (const rule of GHA_LINT_RULES) {
    if (rule.check(text)) {
      findings.push({
        id: rule.id,
        severity: rule.severity,
        title: rule.title,
        fix: rule.fix
      });
    }
  }
  const penalty = findings.reduce(
    (acc, f) => acc + (f.severity === 'critical' ? 25 : f.severity === 'high' ? 15 : f.severity === 'medium' ? 8 : 4),
    0
  );
  const score = Math.max(0, 100 - penalty);
  return {
    filename: filename || '.github/workflows/ci.yml',
    health_score: score,
    grade: score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 60 ? 'C' : 'D',
    findings_count: findings.length,
    findings,
    web_tool: WEB_TOOL_URL,
    upgrade_cta: `Want continuous CI self-healing, flaky test isolation, and automated fix PRs? Try GreenBuild: ${CTA_URL}`
  };
}

const TOOLS = [
  {
    name: 'triage_ci_log',
    description:
      'Analyze failing GitHub Actions / Jest / Pytest / Cargo / Go / Docker CI logs across 12 failure classes (OOM exit 137, flaky timeouts, lockfile drift, 429 rate limits, missing secrets, ENOSPC, EADDRINUSE) and return root cause, flaky score, and exact fix.',
    inputSchema: {
      type: 'object',
      properties: {
        log_text: { type: 'string', description: 'Raw CI failure log snippet' },
        repo_name: { type: 'string', description: 'Optional repository name for context' }
      },
      required: ['log_text']
    }
  },
  {
    name: 'lint_gha_workflow',
    description:
      'Audit a GitHub Actions workflow YAML against 10 CI/CD reliability, speed, and security rules (timeout-minutes, concurrency, SHA pinning, script injection, caching, npm ci, pull_request_target).',
    inputSchema: {
      type: 'object',
      properties: {
        yaml_text: { type: 'string', description: 'GitHub Actions workflow YAML content' },
        filename: { type: 'string', description: 'Optional workflow filename (e.g. .github/workflows/ci.yml)' }
      },
      required: ['yaml_text']
    }
  }
];

function send(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n');
}

function handleMessage(msg) {
  if (!msg || typeof msg !== 'object') return;
  const { id, method, params } = msg;

  if (method === 'notifications/initialized') return;

  if (method === 'initialize') {
    send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: (params && params.protocolVersion) || '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'ci-failure-triage-mcp', version: '1.0.0' }
      }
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
    const name = params && params.name;
    const args = (params && params.arguments) || {};
    let resultObj;
    if (name === 'triage_ci_log') {
      resultObj = triageCiLog(args.log_text, args.repo_name);
    } else if (name === 'lint_gha_workflow') {
      resultObj = lintGhaWorkflow(args.yaml_text, args.filename);
    } else {
      send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Unknown tool: ${name}` } });
      return;
    }
    send({
      jsonrpc: '2.0',
      id,
      result: {
        content: [{ type: 'text', text: JSON.stringify(resultObj, null, 2) }]
      }
    });
    return;
  }

  if (id !== undefined) {
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
  }
}

if (require.main === module) {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on('line', (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      handleMessage(JSON.parse(trimmed));
    } catch (err) {
      send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: String(err.message || err) } });
    }
  });
}

module.exports = { triageCiLog, lintGhaWorkflow };
