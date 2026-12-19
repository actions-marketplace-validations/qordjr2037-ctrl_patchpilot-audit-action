const { spawnSync } = require("child_process");
const path = require("path");
const input = [
  JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }),
  JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} }),
  JSON.stringify({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "triage_github_issue", arguments: { issue_text: "TypeError: Cannot read properties of undefined (reading 'userId') at src/auth/session.ts:88 after JWT expires" } } }),
  JSON.stringify({ jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "draft_issue_fix_plan", arguments: { issue_text: "UnhandledPromiseRejection in src/api/db.ts:42 postgres deadlock", repo: "org/app" } } }),
].join("\n") + "\n";

const r = spawnSync(process.execPath, [path.join(__dirname, "index.js")], { input, encoding: "utf8" });
if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
const lines = r.stdout.trim().split(/\r?\n/).map(l => JSON.parse(l));
if (lines.length !== 4) throw new Error("Expected 4 responses, got " + lines.length);
if (!lines[1].result.tools.length) throw new Error("No tools");
const t3 = JSON.parse(lines[2].result.content[0].text);
if (!t3.ok || !t3.suspected_files.includes("src/auth/session.ts:88")) throw new Error("Bad triage output");
if (!lines[3].result.content[0].text.includes("IssueCloser Automated Fix Plan")) throw new Error("Bad plan output");
console.log("JSON-RPC 4/4 PASS:", { readiness: t3.readiness_score, findings: t3.findings.length, files: t3.suspected_files });
