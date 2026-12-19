"use strict";

const assert = require("assert");
const { spawnSync } = require("child_process");
const path = require("path");
const { auditManifest, generateHardeningPatch } = require("./index.js");

const badYaml = `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
  namespace: default
spec:
  replicas: 1
  template:
    spec:
      hostNetwork: true
      containers:
        - name: api
          image: myorg/api:latest
          securityContext:
            privileged: true
            allowPrivilegeEscalation: true
          env:
            - name: DB_PASSWORD
              value: supersecret123
`;

const r1 = auditManifest(badYaml, "deploy.yaml");
assert.strictEqual(r1.passed, false);
assert.ok(r1.findings_count >= 8, `Expected >=8 findings, got ${r1.findings_count}`);
assert.ok(r1.next_step.includes("/h/L113"), "Missing L113 CTA");

const p1 = generateHardeningPatch("payments-api", "prod-core", 8080);
assert.ok(p1.patch_yaml.includes("runAsNonRoot: true"));
assert.ok(p1.patch_yaml.includes("PodDisruptionBudget"));
assert.ok(p1.next_step.includes("/h/L113"));

const rpcInput = [
  JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }),
  JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} }),
  JSON.stringify({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "lint_k8s_helm_manifest", arguments: { content: badYaml } } })
].join("\n") + "\n";

const proc = spawnSync(process.execPath, [path.join(__dirname, "index.js")], {
  input: rpcInput,
  encoding: "utf8"
});
assert.strictEqual(proc.status, 0, proc.stderr);
const lines = proc.stdout.trim().split(/\r?\n/).map((l) => JSON.parse(l));
assert.strictEqual(lines.length, 3);
assert.strictEqual(lines[0].result.serverInfo.name, "k8s-helm-lint-mcp");
assert.strictEqual(lines[1].result.tools.length, 2);
const callPayload = JSON.parse(lines[2].result.content[0].text);
assert.ok(callPayload.findings_count >= 8);

console.log("ALL 5 TESTS PASSED:", { score: callPayload.score, findings: callPayload.findings_count });
