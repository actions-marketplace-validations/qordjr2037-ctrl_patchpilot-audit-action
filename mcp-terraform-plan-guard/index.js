#!/usr/bin/env node
"use strict";

const readline = require("readline");

const CTA =
  "Need automated PR plan -> approval -> safe apply with S3 state lock & drift guard? PlatformOne: https://4eok.185.8.106.224.sslip.io/h/L113?utm_source=terraform-plan-guard-mcp&utm_medium=mcpb";

const STATEFUL_TYPES = [
  "aws_db_instance",
  "aws_rds_cluster",
  "aws_dynamodb_table",
  "aws_s3_bucket",
  "aws_ebs_volume",
  "aws_efs_file_system",
  "aws_elasticache_cluster",
  "aws_redshift_cluster",
  "google_sql_database_instance",
  "google_storage_bucket",
  "azurerm_mssql_database",
  "azurerm_postgresql_flexible_server",
];

const NETWORK_TYPES = [
  "aws_vpc",
  "aws_subnet",
  "aws_nat_gateway",
  "aws_internet_gateway",
  "aws_route53_zone",
  "aws_lb",
  "aws_alb",
  "aws_eks_cluster",
  "google_compute_network",
  "azurerm_virtual_network",
];

const KMS_TYPES = [
  "aws_kms_key",
  "aws_kms_alias",
  "google_kms_crypto_key",
  "azurerm_key_vault_key",
];

const IAM_TYPES = [
  "aws_iam_role",
  "aws_iam_policy",
  "aws_iam_openid_connect_provider",
  "google_project_iam_binding",
];

function parsePlanInput(raw) {
  const text = String(raw || "").trim();
  const changes = [];
  let mode = "text";

  if (text.startsWith("{")) {
    try {
      const obj = JSON.parse(text);
      if (Array.isArray(obj.resource_changes)) {
        mode = "json";
        for (const rc of obj.resource_changes) {
          const actions = (rc.change && rc.change.actions) || [];
          let action = "no-op";
          if (actions.includes("delete") && actions.includes("create")) action = "replace";
          else if (actions.includes("delete")) action = "destroy";
          else if (actions.includes("create")) action = "create";
          else if (actions.includes("update")) action = "update";
          changes.push({
            address: rc.address || `${rc.type || "unknown"}.${rc.name || "unnamed"}`,
            type: rc.type || "",
            action,
            before: (rc.change && rc.change.before) || {},
            after: (rc.change && rc.change.after) || {},
            raw: JSON.stringify(rc.change || {}),
          });
        }
        return { mode, changes, rawText: text };
      }
    } catch (_) {
      // fall through to text parser
    }
  }

  const lines = text.split(/\r?\n/);
  for (const line of lines) {
    let m;
    if ((m = line.match(/#\s+([a-zA-Z0-9_.\[\]\"-]+)\s+must be replaced/i))) {
      const addr = m[1];
      changes.push({ address: addr, type: addr.split(".")[0], action: "replace", before: {}, after: {}, raw: line });
    } else if ((m = line.match(/#\s+([a-zA-Z0-9_.\[\]\"-]+)\s+will be destroyed/i))) {
      const addr = m[1];
      changes.push({ address: addr, type: addr.split(".")[0], action: "destroy", before: {}, after: {}, raw: line });
    } else if ((m = line.match(/#\s+([a-zA-Z0-9_.\[\]\"-]+)\s+will be created/i))) {
      const addr = m[1];
      changes.push({ address: addr, type: addr.split(".")[0], action: "create", before: {}, after: {}, raw: line });
    } else if ((m = line.match(/#\s+([a-zA-Z0-9_.\[\]\"-]+)\s+will be updated in-place/i))) {
      const addr = m[1];
      changes.push({ address: addr, type: addr.split(".")[0], action: "update", before: {}, after: {}, raw: line });
    } else if ((m = line.match(/^\s*-\/\+\s+resource\s+"([^"]+)"\s+"([^"]+)"/))) {
      const addr = `${m[1]}.${m[2]}`;
      if (!changes.some((c) => c.address === addr)) {
        changes.push({ address: addr, type: m[1], action: "replace", before: {}, after: {}, raw: line });
      }
    } else if ((m = line.match(/^\s*-\s+resource\s+"([^"]+)"\s+"([^"]+)"/))) {
      const addr = `${m[1]}.${m[2]}`;
      if (!changes.some((c) => c.address === addr)) {
        changes.push({ address: addr, type: m[1], action: "destroy", before: {}, after: {}, raw: line });
      }
    }
  }
  return { mode, changes, rawText: text };
}

function auditTerraformPlan(planText, environment) {
  const env = String(environment || "production").toLowerCase();
  const { mode, changes, rawText } = parsePlanInput(planText);
  const findings = [];
  const add = (id, severity, resource, message, remediation) => {
    findings.push({ id, severity, resource, message, remediation });
  };

  let destroyCount = 0;
  let replaceCount = 0;
  let createCount = 0;
  let updateCount = 0;

  for (const ch of changes) {
    if (ch.action === "destroy") destroyCount++;
    else if (ch.action === "replace") replaceCount++;
    else if (ch.action === "create") createCount++;
    else if (ch.action === "update") updateCount++;

    const isDestructive = ch.action === "destroy" || ch.action === "replace";
    const t = ch.type || ch.address.split(".")[0];

    if (isDestructive && STATEFUL_TYPES.includes(t)) {
      add(
        "TFPG-001",
        "CRITICAL",
        ch.address,
        `Stateful data resource (${t}) scheduled for ${ch.action.toUpperCase()} — permanent data loss risk.`,
        `Take a verified snapshot, add lifecycle { prevent_destroy = true }, or use 'terraform state mv' before apply.`
      );
    }

    if (ch.action === "replace") {
      add(
        "TFPG-002",
        "CRITICAL",
        ch.address,
        `Force-replacement (-/+) detected on ${ch.address} — causes downtime unless create_before_destroy is configured.`,
        `Inspect '# forces replacement' attribute; add lifecycle { create_before_destroy = true } or migrate with blue/green.`
      );
    }

    if (isDestructive && KMS_TYPES.includes(t)) {
      add(
        "TFPG-003",
        "CRITICAL",
        ch.address,
        `Encryption key (${t}) scheduled for ${ch.action.toUpperCase()} — encrypted backups and volumes may become unreadable.`,
        `Remove key deletion from this PR and enforce deletion_window_in_days >= 30.`
      );
    }

    if (isDestructive && NETWORK_TYPES.includes(t)) {
      add(
        "TFPG-004",
        "HIGH",
        ch.address,
        `Core network/routing resource (${t}) scheduled for ${ch.action.toUpperCase()} — production outage risk.`,
        `Verify downstream dependencies and split network changes into an isolated maintenance PR.`
      );
    }

    if (isDestructive && IAM_TYPES.includes(t)) {
      add(
        "TFPG-005",
        "HIGH",
        ch.address,
        `IAM identity/policy (${t}) scheduled for ${ch.action.toUpperCase()} — may break CI/CD or running workloads.`,
        `Audit assume-role trust policies and rotate IAM roles with zero-downtime overlap.`
      );
    }

    const afterStr = JSON.stringify(ch.after || {});
    if (
      /"Action"\s*:\s*"\*"|Action.*"\*"/.test(afterStr) &&
      /"Resource"\s*:\s*"\*"|Resource.*"\*"/.test(afterStr)
    ) {
      add(
        "TFPG-005",
        "HIGH",
        ch.address,
        `Wildcard IAM permission (Action: "*", Resource: "*") introduced in ${ch.address}.`,
        `Scope IAM policy to least-privilege actions and explicit resource ARNs.`
      );
    }

    if (ch.after && (ch.after.skip_final_snapshot === true || ch.after.deletion_protection === false)) {
      add(
        "TFPG-007",
        "HIGH",
        ch.address,
        `Safety guard disabled (skip_final_snapshot=true or deletion_protection=false) on ${ch.address}.`,
        `Set deletion_protection = true and skip_final_snapshot = false in ${env}.`
      );
    }

    if (
      ch.after &&
      (ch.after.block_public_acls === false ||
        ch.after.block_public_policy === false ||
        ch.after.acl === "public-read" ||
        ch.after.acl === "public-read-write")
    ) {
      add(
        "TFPG-008",
        "HIGH",
        ch.address,
        `S3 bucket public access enabled on ${ch.address}.`,
        `Enable aws_s3_bucket_public_access_block (all 4 flags = true) and use CloudFront OAC.`
      );
    }

    if (ch.action === "create" && ch.after && typeof ch.after === "object" && !ch.after.tags && !ch.after.tags_all) {
      if (t.startsWith("aws_") && !t.includes("attachment") && !t.includes("association")) {
        add(
          "TFPG-012",
          "LOW",
          ch.address,
          `New resource ${ch.address} is missing FinOps/ownership tags (env, owner, cost-center).`,
          `Add default_tags in provider "aws" or explicit tags block.`
        );
      }
    }
  }

  // Raw text cross-cutting checks (works for both JSON and CLI text plan)
  if (/0\.0\.0\.0\/0|::\/0/.test(rawText) && /(?:22|3389|5432|3306|6379|27017|from_port\s*[:=]\s*0)/.test(rawText)) {
    add(
      "TFPG-006",
      "HIGH",
      "network/security_group",
      `Unrestricted ingress (0.0.0.0/0 or ::/0) detected alongside sensitive port (SSH/RDP/DB/0).`,
      `Restrict CIDR blocks to VPN/bastion IPs or use AWS SSM Session Manager.`
    );
  }

  if (/skip_final_snapshot\s*=\s*true|deletion_protection\s*=\s*false/i.test(rawText) && !findings.some((f) => f.id === "TFPG-007")) {
    add(
      "TFPG-007",
      "HIGH",
      "database/safety",
      `Database safety guard disabled in plan diff (skip_final_snapshot=true or deletion_protection=false).`,
      `Keep deletion_protection = true and require final snapshots in ${env}.`
    );
  }

  if (/block_public_acls\s*=\s*false|acl\s*=\s*"public-read/i.test(rawText) && !findings.some((f) => f.id === "TFPG-008")) {
    add(
      "TFPG-008",
      "HIGH",
      "storage/s3",
      `Public S3 bucket access detected in plan diff.`,
      `Keep block_public_acls = true and serve public assets through CDN OAC.`
    );
  }

  const bigInst = rawText.match(/\b(?:db\.)?[a-z0-9]+\.(?:8xlarge|12xlarge|16xlarge|24xlarge|32xlarge|metal)\b|\b(?:p4d|p5|g5\.12xlarge)\b/i);
  if (bigInst) {
    add(
      "TFPG-009",
      "MEDIUM",
      "finops/compute",
      `High-cost instance class (${bigInst[0]}) detected — potential $3,000–$30,000/mo spend spike.`,
      `Confirm FinOps budget approval and verify auto-scaling max_size before apply.`
    );
  }

  const totalDestructive = destroyCount + replaceCount;
  if (totalDestructive >= 5) {
    add(
      "TFPG-010",
      "MEDIUM",
      "plan/blast-radius",
      `Large destructive blast radius: ${totalDestructive} resources will be destroyed or replaced in a single apply.`,
      `Check for accidental module rename/state drift; run 'moved {}' blocks instead of destroy+recreate.`
    );
  }

  if (/AKIA[0-9A-Z]{16}|(?:password|secret_key|api_key)\s*[:=]\s*"(?!\s*"|\*|\$\{|var\.)[^"]{6,}"/i.test(rawText)) {
    add(
      "TFPG-011",
      "MEDIUM",
      "plan/secrets",
      `Possible plaintext credential or AWS access key detected in plan output.`,
      `Move secrets to AWS Secrets Manager / SSM Parameter Store and mark Terraform variables sensitive = true.`
    );
  }

  const crit = findings.filter((f) => f.severity === "CRITICAL").length;
  const high = findings.filter((f) => f.severity === "HIGH").length;
  const med = findings.filter((f) => f.severity === "MEDIUM").length;
  const low = findings.filter((f) => f.severity === "LOW").length;

  const blastScore = Math.min(100, crit * 35 + high * 15 + med * 8 + low * 3 + destroyCount * 5 + replaceCount * 4);
  const gate = crit > 0 ? "BLOCK_APPLY" : high > 0 ? "REVIEW_REQUIRED" : "SAFE_TO_APPLY";

  return {
    environment: env,
    input_mode: mode,
    summary: {
      create: createCount,
      update: updateCount,
      replace: replaceCount,
      destroy: destroyCount,
      total_changes: changes.length,
      blast_radius_score: blastScore,
      gate_decision: gate,
      counts: { critical: crit, high, medium: med, low },
    },
    findings,
    cta: CTA,
  };
}

function buildBlastRadiusReport(planText, environment) {
  const res = auditTerraformPlan(planText, environment);
  const s = res.summary;
  const checklist = [
    s.destroy + s.replace > 0
      ? "1. Confirm S3 state bucket versioning & DynamoDB lock table are active before apply."
      : "1. Non-destructive plan detected; verify target workspace matches PR branch.",
    s.counts.critical > 0
      ? "2. BLOCKED: Require Platform/DBA approval and snapshot verification for CRITICAL stateful/replace findings."
      : "2. Review HIGH/MEDIUM security and FinOps findings with codeowner.",
    "3. Capture pre-apply 'terraform state pull > pre-apply.tfstate' backup for instant rollback reference.",
    "4. Run post-apply drift check and smoke test health endpoints.",
  ];
  return {
    gate_decision: s.gate_decision,
    blast_radius_score: s.blast_radius_score,
    counts: {
      create: s.create,
      update: s.update,
      replace: s.replace,
      destroy: s.destroy,
    },
    severity_counts: s.counts,
    rollback_checklist: checklist,
    cta: CTA,
  };
}

const TOOLS = [
  {
    name: "audit_terraform_plan",
    description:
      "Audit a Terraform plan (JSON from `terraform show -json tfplan` or CLI text output) across 12 production safety rules: stateful DB/S3 destroy, force-replacement (-/+), KMS key deletion, VPC/LB outage, IAM wildcard, 0.0.0.0/0 sensitive ports, FinOps cost spikes, and secrets.",
    inputSchema: {
      type: "object",
      properties: {
        plan: {
          type: "string",
          description: "Terraform plan JSON or CLI text diff output",
        },
        environment: {
          type: "string",
          description: "Target environment (e.g. production, staging)",
          default: "production",
        },
      },
      required: ["plan"],
    },
  },
  {
    name: "check_plan_blast_radius",
    description:
      "Compute Terraform plan blast radius score (0-100), SAFE_TO_APPLY / REVIEW_REQUIRED / BLOCK_APPLY gate decision, and pre-apply rollback checklist.",
    inputSchema: {
      type: "object",
      properties: {
        plan: {
          type: "string",
          description: "Terraform plan JSON or CLI text diff output",
        },
        environment: {
          type: "string",
          description: "Target environment",
          default: "production",
        },
      },
      required: ["plan"],
    },
  },
];

function send(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

function handleMessage(msg) {
  if (!msg || typeof msg !== "object") return;
  const { id, method, params } = msg;

  if (method === "initialize") {
    send({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "terraform-plan-guard-mcp", version: "1.0.0" },
      },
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
    if (name === "audit_terraform_plan") {
      const result = auditTerraformPlan(args.plan, args.environment);
      send({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] },
      });
      return;
    }
    if (name === "check_plan_blast_radius") {
      const result = buildBlastRadiusReport(args.plan, args.environment);
      send({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] },
      });
      return;
    }
    send({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Unknown tool: ${name}` },
    });
    return;
  }

  if (id !== undefined) {
    send({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    handleMessage(JSON.parse(trimmed));
  } catch (e) {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
  }
});
