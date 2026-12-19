# CI Failure Triage & GitHub Actions Linter MCP

Zero-dependency local stdio **Model Context Protocol (MCP)** server and free browser tool that triages failing CI/CD logs (12 root-cause classes) and audits GitHub Actions workflow YAML (10 reliability, speed, and security rules).

- **Live Free Web Tool (no install, runs 100% locally in browser)**: https://qordjr2037-ctrl.github.io/ci-failure-triage-mcp/
- **Autonomous CI Self-Healing & Flaky Test Quarantine (GreenBuild)**: https://4eok.185.8.106.224.sslip.io/h/L112?utm_source=ci-failure-triage-readme

## Tools

| Tool | Description |
|---|---|
| `triage_ci_log` | Classifies failing CI logs (OOM exit 137, flaky network/test timeouts, lockfile drift, 429 rate limits, missing secrets, ENOSPC, EADDRINUSE, TypeScript/lint errors, cache corruption) with flaky probability (0–100) and exact fix steps. |
| `lint_gha_workflow` | Audits `.github/workflows/*.yml` against 10 rules: `timeout-minutes`, `concurrency`, `permissions: write-all`, script injection (`github.event.*`), SHA action pinning, `npm ci`, dependency cache, `pull_request_target` checkout risk, hardcoded secrets, and deprecated runners. |

## Quick Install

### Claude Desktop / Cursor / Windsurf (`.mcpb` bundle)
Download `ci-failure-triage-mcp-1.0.0.mcpb` from [GitHub Releases](https://github.com/qordjr2037-ctrl/ci-failure-triage-mcp/releases/latest) or add to your MCP config:

```json
{
  "mcpServers": {
    "ci-failure-triage": {
      "command": "node",
      "args": ["/path/to/ci-failure-triage-mcp/index.js"]
    }
  }
}
```

### Verify Locally

```bash
npm test
```

## Upgrade to Continuous CI Self-Healing

Stop burning developer hours on red builds and flaky test reruns. **GreenBuild** connects to your GitHub org to classify failures, quarantine flaky specs, and open verified fix PRs automatically:
https://4eok.185.8.106.224.sslip.io/h/L112?utm_source=ci-failure-triage-readme

## License

MIT
