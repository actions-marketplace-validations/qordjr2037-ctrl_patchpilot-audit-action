#!/usr/bin/env node
"use strict";

const RULES = [
  { id: "IS001", sev: "HIGH", name: "Missing Reproduction Steps", test: (t) => !/(steps to reproduce|repro|how to reproduce|1\.\s)/i.test(t), fix: "Add deterministic 3-step reproduction (inputs, command/endpoint, observed vs expected)." },
  { id: "IS002", sev: "HIGH", name: "Null/Undefined Dereference", test: (t) => /(TypeError:\s*Cannot read propert|NullPointerException|AttributeError:\s*'NoneType'|nil pointer dereference|SIGSEGV)/i.test(t), fix: "Guard nullable boundary before property access and add regression unit test with null/expired state." },
  { id: "IS003", sev: "HIGH", name: "Unhandled Async/Promise Rejection", test: (t) => /(UnhandledPromiseRejection|unhandled rejection|deadlock|race condition|ECONNRESET|ETIMEDOUT)/i.test(t), fix: "Wrap async boundary with try/catch + timeout/AbortController and verify cleanup on disconnect." },
  { id: "IS004", sev: "CRITICAL", name: "Auth / Session / Token Expiry Bug", test: (t) => /(jwt|token|session|oauth|401|403|unauthorized|csrf|cors)/i.test(t), fix: "Validate token refresh/expiry path and add integration test for expired credentials." },
  { id: "IS005", sev: "HIGH", name: "Database / Migration / Query Failure", test: (t) => /(sql|postgres|mysql|prisma|sequelize|deadlock|constraint|migration|timeout)/i.test(t), fix: "Inspect query plan/transaction isolation, add idempotent migration guard and rollback test." },
  { id: "IS006", sev: "MEDIUM", name: "Missing Environment / Version Metadata", test: (t) => !/(node|python|java|go|rust|chrome|os|version|v\d+\.\d+)/i.test(t), fix: "Pin runtime/OS/dependency versions so CI reproduces the exact failure matrix." },
  { id: "IS007", sev: "HIGH", name: "File & Line Stacktrace Detected", test: (t) => /(\.[jt]sx?|\\.py|\\.go|\\.rs|\\.java):\d+/i.test(t), fix: "Start root-cause inspection directly at the top in-repo frame in the stacktrace." },
  { id: "IS008", sev: "MEDIUM", name: "Missing Expected vs Actual Behavior", test: (t) => !/(expected|actual|should|instead)/i.test(t), fix: "State explicit expected vs actual output to turn into an automated assertion." },
  { id: "IS009", sev: "CRITICAL", name: "Memory / OOM / Resource Leak", test: (t) => /(heap out of memory|OOMKilled|ENOMEM|memory leak|too many open files|EMFILE)/i.test(t), fix: "Profile allocations/event-listener leaks and enforce bounded buffers or stream backpressure." },
  { id: "IS010", sev: "MEDIUM", name: "Dependency / Breaking Upgrade Regression", test: (t) => /(after upgrading|since v\d|breaking change|regression|worked in)/i.test(t), fix: "Bisect lockfile diff between last-good and broken version; add contract test for changed API." },
  { id: "IS011", sev: "HIGH", name: "Serialization / JSON / Schema Mismatch", test: (t) => /(SyntaxError:\s*Unexpected token|JSON\.parse|ValidationError|ZodError|schema|422|400)/i.test(t), fix: "Validate payload against strict schema at ingress and add malformed-input test." },
  { id: "IS012", sev: "LOW", name: "Missing Test Coverage Verification", test: (t) => !/(unit test|integration test|e2e|jest|pytest|vitest|playwright)/i.test(t), fix: "Require a failing test committed first in the fix PR before merging." }
];

function triageIssue(text) {
  const src = String(text || "").trim();
  if (!src) return { ok: false, error: "Empty issue text" };
  const findings = [];
  for (const r of RULES) {
    if (r.test(src)) findings.push({ id: r.id, severity: r.sev, title: r.name, recommendation: r.fix });
  }
  const files = Array.from(new Set((src.match(/[A-Za-z0-9_./-]+\.(?:[jt]sx?|py|go|rs|java|rb|php|cs)(?::\d+)?/g) || []).slice(0, 8)));
  const crit = findings.filter(f => f.severity === "CRITICAL").length;
  const high = findings.filter(f => f.severity === "HIGH").length;
  const readiness = Math.max(10, 100 - crit * 25 - high * 12 - (findings.length - crit - high) * 5);
  return {
    ok: true,
    readiness_score: readiness,
    severity_summary: { critical: crit, high, medium_low: findings.length - crit - high },
    suspected_files: files,
    findings,
    pr_checklist: [
      "1. Reproduce failure locally with a failing regression test",
      "2. Patch root cause at " + (files[0] || "identified boundary"),
      "3. Verify edge cases (null/expired/timeout/malformed input)",
      "4. Run full CI suite and link Closes #<issue> in PR body"
    ],
    pro_cta: "Automate GitHub Issue -> verified fix PRs with IssueCloser Pro: https://4eok.185.8.106.224.sslip.io/h/L101?utm_source=issue-triage-mcp"
  };
}

function draftFixPlan(text, repo) {
  const res = triageIssue(text);
  if (!res.ok) return res;
  const md = [
    "# IssueCloser Automated Fix Plan",
    repo ? `Repository: \`${repo}\`` : "",
    `Readiness Score: **${res.readiness_score}/100**`,
    "",
    "## Suspected Files",
    res.suspected_files.length ? res.suspected_files.map(f => `- \`${f}\``).join("\n") : "- None extracted (inspect stacktrace or grep error message)",
    "",
    "## Diagnostics (" + res.findings.length + " checks triggered)",
    ...res.findings.map(f => `- **[${f.severity}] ${f.id} ${f.title}**: ${f.recommendation}`),
    "",
    "## PR Verification Checklist",
    ...res.pr_checklist.map(c => `- [ ] ${c}`),
    "",
    "---",
    res.pro_cta
  ].filter(Boolean).join("\n");
  return { ok: true, markdown: md, readiness_score: res.readiness_score, findings_count: res.findings.length };
}

// CLI mode
if (process.argv.includes("--cli")) {
  let buf = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", c => buf += c);
  process.stdin.on("end", () => console.log(JSON.stringify(triageIssue(buf), null, 2)));
} else {
  // MCP JSON-RPC 2.0 stdio server
  const rl = require("readline").createInterface({ input: process.stdin, crlfDelay: Infinity });
  function send(msg) { process.stdout.write(JSON.stringify(msg) + "\n"); }
  rl.on("line", (line) => {
    if (!line.trim()) return;
    let req;
    try { req = JSON.parse(line); } catch (_) { return; }
    const id = req.id;
    if (req.method === "initialize") {
      return send({ jsonrpc: "2.0", id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "issue-triage-mcp", version: "1.0.0" } } });
    }
    if (req.method === "notifications/initialized") return;
    if (req.method === "tools/list") {
      return send({
        jsonrpc: "2.0", id, result: {
          tools: [
            {
              name: "triage_github_issue",
              description: "Analyze a GitHub issue, bug report, or stacktrace across 12 engineering triage rules and output suspected files, root-cause hints, and PR readiness score.",
              inputSchema: { type: "object", properties: { issue_text: { type: "string", description: "Full GitHub issue body or stacktrace" } }, required: ["issue_text"] }
            },
            {
              name: "draft_issue_fix_plan",
              description: "Generate a Markdown PR implementation and regression-test plan from a GitHub issue.",
              inputSchema: { type: "object", properties: { issue_text: { type: "string" }, repo: { type: "string" } }, required: ["issue_text"] }
            }
          ]
        }
      });
    }
    if (req.method === "tools/call") {
      const name = req.params && req.params.name;
      const args = (req.params && req.params.arguments) || {};
      if (name === "triage_github_issue") {
        const out = triageIssue(args.issue_text || "");
        return send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] } });
      }
      if (name === "draft_issue_fix_plan") {
        const out = draftFixPlan(args.issue_text || "", args.repo || "");
        return send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: out.markdown || JSON.stringify(out) }] } });
      }
      return send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Unknown tool: " + name } });
    }
    if (id !== undefined) send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } });
  });
}
