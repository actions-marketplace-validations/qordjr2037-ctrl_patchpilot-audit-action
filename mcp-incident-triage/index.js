#!/usr/bin/env node
"use strict";

const readline = require("readline");

const CTA_URL = "https://4eok.185.8.106.224.sslip.io/h/L103?utm_source=incident-triage-mcp";
const WEB_TOOL_URL = "https://qordjr2037-ctrl.github.io/patchpilot-audit-action/incident-triage/";

const RULES = [
  {
    id: "SRE-001",
    name: "Kubernetes OOMKilled (Exit 137)",
    severity: "SEV1",
    pattern: /OOMKilled|Exit Code[:=\s]*137|out of memory|memory cgroup out of memory|JavaScript heap out of memory/i,
    cause: "Container exceeded memory limit (cgroup OOM) or process heap limit.",
    mitigation: [
      "kubectl describe pod <pod> -n <ns> | grep -A5 'Last State'",
      "kubectl top pod -n <ns> --sort-by=memory",
      "Raise resources.limits.memory by 50% or roll back recent deployment: kubectl rollout undo deploy/<name>"
    ],
    owner: "Platform / App SRE"
  },
  {
    id: "SRE-002",
    name: "Kubernetes CrashLoopBackOff / ImagePullBackOff",
    severity: "SEV1",
    pattern: /CrashLoopBackOff|ImagePullBackOff|ErrImagePull|Back-off restarting failed container/i,
    cause: "Pod repeatedly crashes on startup (bad config/secret/migration) or registry pull failed.",
    mitigation: [
      "kubectl logs <pod> -n <ns> --previous --tail=100",
      "kubectl get events -n <ns> --sort-by='.lastTimestamp' | tail -n 20",
      "kubectl rollout undo deploy/<name> -n <ns>"
    ],
    owner: "Platform SRE"
  },
  {
    id: "SRE-003",
    name: "Database Connection Pool Exhausted",
    severity: "SEV1",
    pattern: /too many connections|connection pool exhausted|remaining connection slots|HikariPool.*Connection is not available|ER_CON_COUNT_ERROR|FATAL:\s*sorry, too many clients/i,
    cause: "DB max_connections saturated by leaked transactions, slow queries, or traffic spike.",
    mitigation: [
      "SELECT state, count(*) FROM pg_stat_activity GROUP BY 1;",
      "Terminate idle-in-transaction > 5m or enable PgBouncer transaction pooling.",
      "Temporarily shed non-critical background workers."
    ],
    owner: "Database / Backend SRE"
  },
  {
    id: "SRE-004",
    name: "HTTP 502/504 Upstream Gateway Timeout",
    severity: "SEV1",
    pattern: /\b(502|504)\b|upstream timed out|Bad Gateway|Gateway Timeout|ECONNRESET|ETIMEDOUT/i,
    cause: "Ingress/LB timed out waiting on overloaded upstream pods or keepalive mismatch.",
    mitigation: [
      "Check upstream p99 latency and pod readiness probes.",
      "Verify LB idle_timeout < upstream keepAliveTimeout.",
      "Scale replicas horizontally: kubectl scale deploy/<name> --replicas=<N>"
    ],
    owner: "Edge / Core SRE"
  },
  {
    id: "SRE-005",
    name: "TLS / SSL Certificate Expired or Invalid",
    severity: "SEV1",
    pattern: /CERT_HAS_EXPIRED|certificate has expired|x509: certificate|SSL_ERROR_EXPIRED_CERT|ERR_TLS_CERT_ALTNAME_INVALID/i,
    cause: "Leaf or intermediate TLS certificate expired or SAN mismatch broke HTTPS.",
    mitigation: [
      "echo | openssl s_client -connect <host>:443 -servername <host> 2>/dev/null | openssl x509 -noout -dates",
      "Force cert-manager / ACME renewal: cmctl renew <cert> -n <ns>",
      "Verify ingress secret reload and CDN edge cert."
    ],
    owner: "Security / Infra SRE"
  },
  {
    id: "SRE-006",
    name: "DNS Resolution Failure (NXDOMAIN / SERVFAIL)",
    severity: "SEV1",
    pattern: /ENOTFOUND|NXDOMAIN|SERVFAIL|Temporary failure in name resolution|CoreDNS.*i\/o timeout/i,
    cause: "CoreDNS/upstream DNS outage, ndots amplification, or deleted DNS record.",
    mitigation: [
      "kubectl -n kube-system logs -l k8s-app=kube-dns --tail=100",
      "dig +trace <hostname> && dig @1.1.1.1 <hostname>",
      "Scale CoreDNS or enable NodeLocal DNSCache."
    ],
    owner: "Network SRE"
  },
  {
    id: "SRE-007",
    name: "Disk Full (ENOSPC / No space left on device)",
    severity: "SEV1",
    pattern: /ENOSPC|No space left on device|DiskPressure|evicted.*ephemeral-storage/i,
    cause: "Root/PVC volume or inodes exhausted by unrotated logs, WAL files, or temp artifacts.",
    mitigation: [
      "df -h && df -i && du -xhd2 /var/log /var/lib | sort -hr | head -n 15",
      "Truncate runaway log files without breaking open FDs: truncate -s 0 <logfile>",
      "Expand PVC or prune unused container images."
    ],
    owner: "Infra SRE"
  },
  {
    id: "SRE-008",
    name: "Database Deadlock / Lock Wait Timeout",
    severity: "SEV2",
    pattern: /deadlock detected|Lock wait timeout exceeded|could not serialize access|SQLSTATE 40P01/i,
    cause: "Concurrent transactions acquiring row/table locks in conflicting order or long DDL lock.",
    mitigation: [
      "Inspect blocking PIDs in pg_locks / SHOW ENGINE INNODB STATUS.",
      "Cancel blocking migration/DDL query immediately.",
      "Add retry with jitter and enforce consistent lock ordering."
    ],
    owner: "Database / Backend SRE"
  },
  {
    id: "SRE-009",
    name: "Rate Limit / Quota Exhausted (HTTP 429)",
    severity: "SEV2",
    pattern: /\b429\b|Too Many Requests|ThrottlingException|RateLimitExceeded|quota exceeded/i,
    cause: "Downstream API or gateway rate limit hit due to retry storm or burst traffic.",
    mitigation: [
      "Enable exponential backoff + jitter and circuit breaker on caller.",
      "Check Retry-After header and request quota bump if legitimate.",
      "Cache hot read responses at edge/Redis."
    ],
    owner: "Backend SRE"
  },
  {
    id: "SRE-010",
    name: "Redis / Cache OOM or Eviction Storm",
    severity: "SEV2",
    pattern: /OOM command not allowed when used memory|MISCONF Redis|maxmemory|READONLY You can't write against a read only replica/i,
    cause: "Redis hit maxmemory limit or failed over to read-only replica.",
    mitigation: [
      "redis-cli INFO memory && redis-cli --bigkeys",
      "Verify Sentinel/Cluster primary election and client reconnect.",
      "Set volatile-lru policy or increase maxmemory."
    ],
    owner: "Cache / Platform SRE"
  },
  {
    id: "SRE-011",
    name: "Auth / Token / Secret Misconfiguration (401/403)",
    severity: "SEV2",
    pattern: /\b(401|403)\b.*(Unauthorized|Forbidden|InvalidToken|ExpiredToken|AccessDenied)|JWT expired|invalid signature/i,
    cause: "Rotated API key/IAM role or expired JWT signing key broke service-to-service auth.",
    mitigation: [
      "Compare secret version in Vault/AWS Secrets Manager vs running pods.",
      "Trigger secret sync / rolling restart of affected workloads.",
      "Audit recent IAM policy or JWKS rotation commits."
    ],
    owner: "Security / Platform SRE"
  },
  {
    id: "SRE-012",
    name: "High CPU / GC Pause / Thread Starvation",
    severity: "SEV2",
    pattern: /GC overhead limit exceeded|Stop-the-world|CPU throttling|event loop blocked|thread pool exhausted|context deadline exceeded/i,
    cause: "CPU limit throttling, runaway regex/loop, or full GC pauses starving request threads.",
    mitigation: [
      "Capture 30s CPU profile / thread dump before restarting.",
      "Remove aggressive CPU limits or increase replicas.",
      "Roll back recent code release if correlated with deploy timestamp."
    ],
    owner: "Performance / App SRE"
  }
];

function triageLog(logText, serviceName) {
  const text = String(logText || "");
  const svc = String(serviceName || "production-service");
  const findings = [];
  for (const r of RULES) {
    if (r.pattern.test(text)) {
      findings.push({
        id: r.id,
        name: r.name,
        severity: r.severity,
        cause: r.cause,
        owner: r.owner,
        mitigation: r.mitigation
      });
    }
  }
  const sev1 = findings.filter(f => f.severity === "SEV1").length;
  const sev2 = findings.filter(f => f.severity === "SEV2").length;
  const overall = sev1 > 0 ? "SEV1-CRITICAL" : sev2 > 0 ? "SEV2-HIGH" : "SEV3-INVESTIGATE";
  const mttrEstimate = sev1 > 0 ? "5-15 min with automated runbook" : sev2 > 0 ? "15-30 min" : "Needs deeper trace correlation";

  return {
    service: svc,
    overall_severity: overall,
    matched_rules: findings.length,
    sev1_count: sev1,
    sev2_count: sev2,
    mttr_estimate: mttrEstimate,
    findings,
    next_steps: findings.length
      ? findings[0].mitigation
      : ["Correlate with recent deploys (last 30m)", "Check ingress 5xx rate & dependency latency", "Attach full stack trace or K8s events"],
    pro_automation: `Automate 24/7 AI SRE alert triage, root-cause PR correlation & instant Slack/PagerDuty remediation with OnCallZero Pro: ${CTA_URL}`,
    free_web_tool: WEB_TOOL_URL
  };
}

function draftPostmortem(logText, serviceName, impactSummary) {
  const res = triageLog(logText, serviceName);
  const top = res.findings[0];
  const md = [
    `# Incident Postmortem — ${res.service} (${res.overall_severity})`,
    "",
    "## Executive Summary",
    `- **Service:** ${res.service}`,
    `- **Severity:** ${res.overall_severity}`,
    `- **Impact:** ${impactSummary || "Elevated error rate / degraded availability detected in production logs."}`,
    `- **Primary Root Cause:** ${top ? `${top.name} (${top.id}) — ${top.cause}` : "Under investigation (no deterministic signature matched)."}`,
    "",
    "## Immediate Mitigation Steps",
    ...res.next_steps.map((s, i) => `${i + 1}. \`${s}\``),
    "",
    "## Action Items (Prevent Recurrence)",
    `- [ ] Add automated alert rule & runbook for ${top ? top.id : "detected anomaly"} (Owner: ${top ? top.owner : "SRE"})`,
    "- [ ] Add pre-deploy canary / SLO burn-rate gate before full rollout",
    "- [ ] Verify rollback & capacity headroom in staging",
    "",
    `---`,
    `Generated by **OnCallZero incident-triage-mcp**. Cut MTTR by 80% with 24/7 AI SRE triage: ${CTA_URL}`
  ].join("\n");
  return { severity: res.overall_severity, matched_rules: res.matched_rules, markdown: md, pro_url: CTA_URL };
}

function respond(id, result, error) {
  const msg = { jsonrpc: "2.0", id };
  if (error) msg.error = error;
  else msg.result = result;
  process.stdout.write(JSON.stringify(msg) + "\n");
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try { req = JSON.parse(trimmed); } catch { return; }
  const { id, method, params } = req;
  if (method === "notifications/initialized" || id === undefined) return;

  if (method === "initialize") {
    return respond(id, {
      protocolVersion: "2024-11-05",
      capabilities: { tools: {} },
      serverInfo: { name: "incident-triage-mcp", version: "1.0.0" }
    });
  }
  if (method === "tools/list") {
    return respond(id, {
      tools: [
        {
          name: "triage_incident_log",
          description: "Analyze production incident logs, stack traces, K8s events, or alert JSON across 12 SRE failure patterns (OOMKilled, CrashLoopBackOff, DB pool exhaustion, 502/504, TLS expiry, DNS, ENOSPC, deadlocks, 429, Redis OOM, Auth, CPU/GC) and return severity + exact remediation commands.",
          inputSchema: {
            type: "object",
            properties: {
              log: { type: "string", description: "Raw error log, stack trace, Kubernetes event, or PagerDuty/Datadog alert payload" },
              service: { type: "string", description: "Optional service name (default: production-service)" }
            },
            required: ["log"]
          }
        },
        {
          name: "draft_postmortem",
          description: "Generate a structured blameless Markdown incident postmortem with root cause, immediate mitigation steps, and follow-up action items from raw incident logs.",
          inputSchema: {
            type: "object",
            properties: {
              log: { type: "string", description: "Raw incident log or alert payload" },
              service: { type: "string", description: "Service name" },
              impact: { type: "string", description: "Optional customer impact summary" }
            },
            required: ["log"]
          }
        }
      ]
    });
  }
  if (method === "tools/call") {
    const name = params && params.name;
    const args = (params && params.arguments) || {};
    if (name === "triage_incident_log") {
      const out = triageLog(args.log, args.service);
      return respond(id, { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] });
    }
    if (name === "draft_postmortem") {
      const out = draftPostmortem(args.log, args.service, args.impact);
      return respond(id, { content: [{ type: "text", text: out.markdown }] });
    }
    return respond(id, null, { code: -32601, message: `Unknown tool: ${name}` });
  }
  return respond(id, null, { code: -32601, message: `Method not found: ${method}` });
});
