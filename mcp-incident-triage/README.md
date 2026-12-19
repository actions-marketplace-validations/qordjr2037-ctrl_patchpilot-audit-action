# SRE Incident Triage & Postmortem MCP (`incident-triage-mcp`)

Zero-dependency local stdio MCP server that diagnoses production incident logs, Kubernetes events, stack traces, and PagerDuty/Datadog alerts across **12 high-frequency SRE failure patterns** — and drafts blameless postmortems in seconds.

- **Free Interactive Web Tool (No Install):** https://qordjr2037-ctrl.github.io/patchpilot-audit-action/incident-triage/
- **OnCallZero Pro (24/7 AI SRE Triage & Automated Remediation):** https://4eok.185.8.106.224.sslip.io/h/L103?utm_source=incident-triage-mcp

## 12 Built-In SRE Diagnostic Rules
- `SRE-001` Kubernetes OOMKilled (Exit 137)
- `SRE-002` CrashLoopBackOff / ImagePullBackOff
- `SRE-003` Database Connection Pool Exhaustion
- `SRE-004` HTTP 502/504 Upstream Gateway Timeout
- `SRE-005` TLS/SSL Certificate Expiry
- `SRE-006` DNS Resolution Failure (NXDOMAIN/SERVFAIL)
- `SRE-007` Disk Full (ENOSPC / DiskPressure)
- `SRE-008` Database Deadlock / Lock Wait Timeout
- `SRE-009` Rate Limit / Quota Exhausted (HTTP 429)
- `SRE-010` Redis / Cache OOM or Failover Read-Only
- `SRE-011` Auth / JWT / Secret Rotation Mismatch (401/403)
- `SRE-012` High CPU / GC Pause / Thread Starvation

## Quick Start
```bash
node index.js
```
