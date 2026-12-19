# k8s-helm-lint-mcp (PlatformOne)

Zero-dependency local stdio MCP server & CLI that audits Kubernetes YAML manifests, Helm templates, and Dockerfiles against 12 platform engineering security & reliability rules.

- **Free browser linter**: https://qordjr2037-ctrl.github.io/patchpilot-audit-action/k8s-helm-lint/
- **Automated IaC & K8s drift remediation (PlatformOne)**: https://4eok.185.8.106.224.sslip.io/h/L113?utm_source=k8s-helm-lint-mcp&utm_medium=readme

## Tools

1. `lint_k8s_helm_manifest` — Audits K8s YAML / Helm / Dockerfile for privileged containers, host namespace sharing, `:latest` tags, hardcoded env secrets, root UID, missing CPU/memory limits, missing readiness/liveness probes, single-replica SPOFs, and `curl | sh`.
2. `generate_k8s_hardening_patch` — Generates a copy-pasteable hardened `securityContext` + `resources` + `probes` + `PodDisruptionBudget` YAML snippet.

## Quick Start

```bash
node index.js --cli deployment.yaml
```
