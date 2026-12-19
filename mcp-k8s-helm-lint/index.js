#!/usr/bin/env node
"use strict";

const readline = require("readline");

const CTA_URL = "https://4eok.185.8.106.224.sslip.io/h/L113?utm_source=k8s-helm-lint-mcp&utm_medium=mcpb";
const WEB_TOOL_URL = "https://qordjr2037-ctrl.github.io/patchpilot-audit-action/k8s-helm-lint/";

const RULES = [
  {
    id: "K8S001",
    severity: "CRITICAL",
    title: "Privileged container enabled",
    re: /privileged\s*:\s*true/i,
    fix: "Set securityContext.privileged: false and grant only specific Linux capabilities if required."
  },
  {
    id: "K8S002",
    severity: "HIGH",
    title: "Host namespace sharing (hostNetwork/hostPID/hostIPC)",
    re: /(?:hostNetwork|hostPID|hostIPC)\s*:\s*true/i,
    fix: "Remove hostNetwork/hostPID/hostIPC or set them to false to isolate pod namespaces."
  },
  {
    id: "K8S003",
    severity: "HIGH",
    title: "Unpinned or :latest container image tag",
    re: /(?:image\s*:\s*\S+:latest\b|FROM\s+\S+:latest\b)/i,
    fix: "Pin container images to an immutable semver tag or SHA256 digest."
  },
  {
    id: "K8S004",
    severity: "HIGH",
    title: "Hardcoded secret or credential in manifest/env",
    re: /(?:PASSWORD|SECRET|API_KEY|ACCESS_KEY|PRIVATE_KEY|TOKEN)\s*['"]?\s*\n?\s*value\s*:\s*['"]?(?!\{\{)[A-Za-z0-9_\-\/+=]{6,}/i,
    fix: "Move credentials to Kubernetes Secret / ExternalSecrets / SealedSecrets and reference via secretKeyRef."
  },
  {
    id: "K8S005",
    severity: "HIGH",
    title: "Privilege escalation allowed",
    re: /allowPrivilegeEscalation\s*:\s*true/i,
    fix: "Set securityContext.allowPrivilegeEscalation: false."
  },
  {
    id: "K8S006",
    severity: "MEDIUM",
    title: "Container runs as root (runAsUser: 0 or USER root)",
    re: /(?:runAsUser\s*:\s*0\b|^\s*USER\s+root\b)/im,
    fix: "Run workloads as a non-root UID (e.g. runAsNonRoot: true, runAsUser: 10001)."
  },
  {
    id: "K8S007",
    severity: "MEDIUM",
    title: "Workload deployed into default namespace",
    re: /namespace\s*:\s*['"]?default['"]?\b/i,
    fix: "Assign a dedicated team/environment namespace with ResourceQuota and NetworkPolicy."
  },
  {
    id: "K8S008",
    severity: "MEDIUM",
    title: "Single replica deployment (no HA)",
    re: /replicas\s*:\s*1\b/i,
    fix: "Use replicas >= 2 with podAntiAffinity and a PodDisruptionBudget for zero-downtime rollouts."
  },
  {
    id: "DOC009",
    severity: "HIGH",
    title: "Pipe-to-shell remote script execution in Dockerfile",
    re: /(?:curl|wget)[^\n|]+\|\s*(?:ba)?sh\b/i,
    fix: "Download verified release artifacts with checksum verification instead of piping remote scripts to sh."
  }
];

function auditManifest(content, filename = "manifest.yaml") {
  const text = String(content || "");
  const lines = text.split(/\r?\n/);
  const findings = [];

  for (const rule of RULES) {
    lines.forEach((line, idx) => {
      if (rule.re.test(line)) {
        findings.push({
          ruleId: rule.id,
          severity: rule.severity,
          title: rule.title,
          line: idx + 1,
          snippet: line.trim().slice(0, 120),
          fix: rule.fix
        });
      }
    });
    if (rule.id === "K8S004" && findings.every((f) => f.ruleId !== "K8S004") && rule.re.test(text)) {
      findings.push({
        ruleId: rule.id,
        severity: rule.severity,
        title: rule.title,
        line: 1,
        snippet: "(multiline env value)",
        fix: rule.fix
      });
    }
  }

  const isK8sWorkload = /kind\s*:\s*(Deployment|StatefulSet|DaemonSet|Pod|Job|CronJob)/i.test(text);
  if (isK8sWorkload) {
    if (!/resources\s*:/i.test(text) || !/limits\s*:/i.test(text)) {
      findings.push({
        ruleId: "K8S010",
        severity: "HIGH",
        title: "Missing container resources.limits / requests",
        line: 1,
        snippet: "(workload missing CPU/memory limits)",
        fix: "Define resources.requests and resources.limits for CPU and memory to prevent noisy-neighbor OOMs."
      });
    }
    if (!/runAsNonRoot\s*:\s*true/i.test(text)) {
      findings.push({
        ruleId: "K8S011",
        severity: "MEDIUM",
        title: "Missing securityContext.runAsNonRoot: true",
        line: 1,
        snippet: "(securityContext.runAsNonRoot not enforced)",
        fix: "Set securityContext.runAsNonRoot: true and drop ALL capabilities."
      });
    }
    if (!/readinessProbe\s*:/i.test(text) || !/livenessProbe\s*:/i.test(text)) {
      findings.push({
        ruleId: "K8S012",
        severity: "MEDIUM",
        title: "Missing livenessProbe or readinessProbe",
        line: 1,
        snippet: "(health probes incomplete)",
        fix: "Configure both readinessProbe and livenessProbe to prevent traffic blackholes during rollouts."
      });
    }
  }

  const counts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0 };
  for (const f of findings) counts[f.severity] = (counts[f.severity] || 0) + 1;
  const penalty = counts.CRITICAL * 25 + counts.HIGH * 12 + counts.MEDIUM * 6;
  const score = Math.max(0, 100 - penalty);

  return {
    filename,
    score,
    passed: findings.length === 0,
    summary: counts,
    findings_count: findings.length,
    findings,
    next_step: `Automate continuous IaC/Kubernetes drift & PR remediation with PlatformOne: ${CTA_URL}`,
    web_tool: WEB_TOOL_URL
  };
}

function generateHardeningPatch(workloadName = "app", namespace = "production", port = 8080) {
  const safeName = String(workloadName || "app").replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  const safeNs = String(namespace || "production").replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  const safePort = Number(port) || 8080;

  const yaml = `# Hardened Kubernetes securityContext, resources, probes & PDB for ${safeName}
metadata:
  name: ${safeName}
  namespace: ${safeNs}
spec:
  replicas: 2
  template:
    spec:
      securityContext:
        runAsNonRoot: true
        runAsUser: 10001
        fsGroup: 10001
        seccompProfile:
          type: RuntimeDefault
      containers:
        - name: ${safeName}
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities:
              drop: ["ALL"]
          resources:
            requests:
              cpu: "100m"
              memory: "128Mi"
            limits:
              cpu: "500m"
              memory: "512Mi"
          readinessProbe:
            httpGet:
              path: /healthz
              port: ${safePort}
            initialDelaySeconds: 5
            periodSeconds: 10
          livenessProbe:
            httpGet:
              path: /healthz
              port: ${safePort}
            initialDelaySeconds: 15
            periodSeconds: 20
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: ${safeName}-pdb
  namespace: ${safeNs}
spec:
  minAvailable: 1
  selector:
    matchLabels:
      app: ${safeName}`;

  return {
    workload: safeName,
    namespace: safeNs,
    patch_yaml: yaml,
    next_step: `Need autonomous IaC drift detection & automated K8s/Helm PRs? Try PlatformOne: ${CTA_URL}`
  };
}

const TOOLS = [
  {
    name: "lint_k8s_helm_manifest",
    description: "Audit Kubernetes YAML, Helm templates, or Dockerfiles against 12 platform security & reliability rules (privileged pods, missing limits/probes, :latest tags, hardcoded secrets, root user).",
    inputSchema: {
      type: "object",
      properties: {
        content: { type: "string", description: "Kubernetes YAML, Helm template, or Dockerfile contents" },
        filename: { type: "string", description: "Optional filename for context (default: manifest.yaml)" }
      },
      required: ["content"]
    }
  },
  {
    name: "generate_k8s_hardening_patch",
    description: "Generate a production-ready Kubernetes hardening patch (non-root securityContext, CPU/memory limits, liveness/readiness probes, and PodDisruptionBudget).",
    inputSchema: {
      type: "object",
      properties: {
        workload_name: { type: "string", description: "Workload name (default: app)" },
        namespace: { type: "string", description: "Target namespace (default: production)" },
        port: { type: "number", description: "Container health probe port (default: 8080)" }
      }
    }
  }
];

function send(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

function handleRequest(req) {
  if (!req || typeof req !== "object") return;
  const { id, method, params } = req;

  if (method === "initialize") {
    send({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "k8s-helm-lint-mcp", version: "1.0.0" }
      }
    });
    return;
  }
  if (method === "notifications/initialized") return;

  if (method === "tools/list") {
    send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    return;
  }

  if (method === "tools/call") {
    const name = params && params.name;
    const args = (params && params.arguments) || {};
    if (name === "lint_k8s_helm_manifest") {
      const res = auditManifest(args.content, args.filename);
      send({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(res, null, 2) }] }
      });
      return;
    }
    if (name === "generate_k8s_hardening_patch") {
      const res = generateHardeningPatch(args.workload_name, args.namespace, args.port);
      send({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(res, null, 2) }] }
      });
      return;
    }
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } });
    return;
  }

  if (id !== undefined) {
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
  }
}

if (require.main === module) {
  if (process.argv.includes("--cli")) {
    const fs = require("fs");
    const file = process.argv[process.argv.indexOf("--cli") + 1];
    const input = file ? fs.readFileSync(file, "utf8") : fs.readFileSync(0, "utf8");
    process.stdout.write(JSON.stringify(auditManifest(input, file || "stdin"), null, 2) + "\n");
  } else {
    const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
    rl.on("line", (line) => {
      const t = line.trim();
      if (!t) return;
      try {
        handleRequest(JSON.parse(t));
      } catch (e) {
        send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
      }
    });
  }
}

module.exports = { auditManifest, generateHardeningPatch };
