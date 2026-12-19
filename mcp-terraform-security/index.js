#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const VERSION = '1.0.0';
const LINK = 'https://4eok.185.8.106.224.sslip.io/h/L114?utm_source=terraform-security-mcp';

const RULES = [
  {
    id: 'AWS-KEY-001',
    severity: 'CRITICAL',
    re: /\bAKIA[0-9A-Z]{16}\b/,
    msg: 'Hard-coded AWS Access Key ID detected in Terraform configuration',
    fix: 'Remove static credentials; use IAM roles, OIDC, or AWS Secrets Manager / environment variables.'
  },
  {
    id: 'AWS-S3-001',
    severity: 'CRITICAL',
    re: /\bacl\s*=\s*"(public-read|public-read-write|authenticated-read)"/i,
    msg: 'S3 bucket ACL grants public or authenticated-users access',
    fix: 'Set acl = "private" and attach aws_s3_bucket_public_access_block with all four block_* = true.'
  },
  {
    id: 'AWS-SG-001',
    severity: 'CRITICAL',
    re: /cidr_blocks\s*=\s*\[\s*"0\.0\.0\.0\/0"\s*\][\s\S]{0,240}(from_port\s*=\s*(22|3389|3306|5432|6379|27017)\b)|(from_port\s*=\s*(22|3389|3306|5432|6379|27017)\b)[\s\S]{0,240}cidr_blocks\s*=\s*\[\s*"0\.0\.0\.0\/0"\s*\]/i,
    msg: 'Security Group exposes admin or database port (22/3389/3306/5432/6379/27017) to 0.0.0.0/0',
    fix: 'Restrict cidr_blocks to corporate VPN/bastion CIDRs or use AWS SSM Session Manager.'
  },
  {
    id: 'AWS-RDS-001',
    severity: 'CRITICAL',
    re: /\bpublicly_accessible\s*=\s*true\b/i,
    msg: 'RDS database instance is publicly_accessible = true',
    fix: 'Set publicly_accessible = false and place the DB subnet group in private subnets.'
  },
  {
    id: 'AWS-IAM-001',
    severity: 'HIGH',
    re: /"Action"\s*:\s*"\*"[\s\S]{0,120}"Resource"\s*:\s*"\*"|"Resource"\s*:\s*"\*"[\s\S]{0,120}"Action"\s*:\s*"\*"|actions\s*=\s*\[\s*"\*"\s*\][\s\S]{0,120}resources\s*=\s*\[\s*"\*"\s*\]/i,
    msg: 'IAM policy grants wildcard Action "*" on Resource "*" (full admin)',
    fix: 'Scope actions and resources to least-privilege ARNs.'
  },
  {
    id: 'AWS-RDS-002',
    severity: 'HIGH',
    re: /\bstorage_encrypted\s*=\s*false\b/i,
    msg: 'RDS storage encryption is explicitly disabled',
    fix: 'Set storage_encrypted = true (and optionally kms_key_id = aws_kms_key.rds.arn).'
  },
  {
    id: 'AWS-EBS-001',
    severity: 'HIGH',
    re: /resource\s+"aws_ebs_volume"[\s\S]{0,300}\bencrypted\s*=\s*false\b/i,
    msg: 'EBS volume encryption is disabled',
    fix: 'Set encrypted = true on aws_ebs_volume and enable aws_ebs_encryption_by_default.'
  },
  {
    id: 'AWS-EC2-001',
    severity: 'HIGH',
    re: /\bhttp_tokens\s*=\s*"optional"/i,
    msg: 'EC2 Instance Metadata Service allows IMDSv1 (http_tokens = "optional")',
    fix: 'Set metadata_options { http_tokens = "required" } to enforce IMDSv2 and prevent SSRF credential theft.'
  },
  {
    id: 'AWS-KMS-001',
    severity: 'MEDIUM',
    re: /\benable_key_rotation\s*=\s*false\b/i,
    msg: 'KMS customer-managed key automatic rotation is disabled',
    fix: 'Set enable_key_rotation = true on aws_kms_key.'
  },
  {
    id: 'AWS-S3-002',
    severity: 'MEDIUM',
    re: /resource\s+"aws_s3_bucket"\s+"([^"]+)"/i,
    checkMissing: /aws_s3_bucket_server_side_encryption_configuration/i,
    msg: 'S3 bucket declared without aws_s3_bucket_server_side_encryption_configuration in file',
    fix: 'Add aws_s3_bucket_server_side_encryption_configuration with AES256 or aws:kms.'
  },
  {
    id: 'AWS-S3-003',
    severity: 'MEDIUM',
    re: /resource\s+"aws_s3_bucket"\s+"([^"]+)"/i,
    checkMissing: /aws_s3_bucket_public_access_block/i,
    msg: 'S3 bucket declared without aws_s3_bucket_public_access_block in file',
    fix: 'Add aws_s3_bucket_public_access_block with block_public_acls/policy = true.'
  },
  {
    id: 'AWS-TRAIL-001',
    severity: 'MEDIUM',
    re: /\benable_log_file_validation\s*=\s*false\b/i,
    msg: 'CloudTrail log file integrity validation is disabled',
    fix: 'Set enable_log_file_validation = true on aws_cloudtrail.'
  }
];

const SEV_ORDER = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };

function stripComments(hcl) {
  return String(hcl)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .map((l) => l.replace(/(^|\s)(#|\/\/).*$/, ''))
    .join('\n');
}

function scanHcl(content, filename) {
  const clean = stripComments(content);
  const findings = [];
  for (const r of RULES) {
    if (!r.re.test(clean)) continue;
    if (r.checkMissing && r.checkMissing.test(clean)) continue;
    findings.push({
      file: filename || '<input.tf>',
      id: r.id,
      severity: r.severity,
      message: r.msg,
      fix: r.fix
    });
  }
  findings.sort((a, b) => SEV_ORDER[a.severity] - SEV_ORDER[b.severity]);
  return findings;
}

function walkTf(dir, maxFiles) {
  const out = [];
  function rec(d) {
    if (out.length >= maxFiles) return;
    let entries;
    try { entries = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
    for (const e of entries) {
      if (out.length >= maxFiles) return;
      if (e.name.startsWith('.') || e.name === 'node_modules' || e.name === '.terraform') continue;
      const full = path.join(d, e.name);
      if (e.isDirectory()) rec(full);
      else if (e.isFile() && (e.name.endsWith('.tf') || e.name.endsWith('.tf.json'))) out.push(full);
    }
  }
  rec(dir);
  return out;
}

function formatReport(findings, filesScanned) {
  const counts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0 };
  for (const f of findings) counts[f.severity] = (counts[f.severity] || 0) + 1;
  const lines = [
    `CloudShield Terraform Security Scan (${filesScanned} file(s), ${findings.length} finding(s): CRITICAL=${counts.CRITICAL}, HIGH=${counts.HIGH}, MEDIUM=${counts.MEDIUM})`
  ];
  if (!findings.length) {
    lines.push('No high-risk AWS Terraform misconfigurations detected.');
  } else {
    for (const f of findings) {
      lines.push(`[${f.severity}] ${f.id} (${f.file}): ${f.message}`);
      lines.push(`  Fix: ${f.fix}`);
    }
  }
  lines.push(`\nAutomated Terraform PR remediation & continuous AWS posture ranking (CloudShield): ${LINK}`);
  return lines.join('\n');
}

const TOOLS = [
  {
    name: 'scan_terraform_hcl',
    description: 'Scan Terraform (.tf) HCL text for AWS security misconfigurations (public S3, 0.0.0.0/0 SG ports, public/unencrypted RDS, IAM wildcards, IMDSv1, hard-coded keys) and return severity-ranked fixes.',
    inputSchema: {
      type: 'object',
      properties: {
        hcl: { type: 'string', description: 'Raw Terraform HCL (.tf) content to scan.' },
        filename: { type: 'string', description: 'Optional filename for display (e.g. main.tf).' }
      },
      required: ['hcl']
    }
  },
  {
    name: 'scan_terraform_dir',
    description: 'Recursively scan local .tf files in a directory for AWS security misconfigurations and return a severity-ranked remediation report.',
    inputSchema: {
      type: 'object',
      properties: {
        dir: { type: 'string', description: 'Path to Terraform directory to scan.' }
      },
      required: ['dir']
    }
  }
];

function send(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n');
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  if (!line.trim()) return;
  let req;
  try { req = JSON.parse(line); } catch { return; }
  const { id, method, params } = req;
  if (method === 'initialize') {
    return send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: (params && params.protocolVersion) || '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'terraform-security-mcp', version: VERSION }
      }
    });
  }
  if (method === 'notifications/initialized') return;
  if (method === 'tools/list') {
    return send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
  }
  if (method === 'tools/call') {
    const name = params && params.name;
    const args = (params && params.arguments) || {};
    try {
      let text = '';
      if (name === 'scan_terraform_hcl') {
        const findings = scanHcl(args.hcl || '', args.filename || 'main.tf');
        text = formatReport(findings, 1);
      } else if (name === 'scan_terraform_dir') {
        const dir = path.resolve(String(args.dir || '.'));
        const files = walkTf(dir, 200);
        const all = [];
        for (const f of files) {
          all.push(...scanHcl(fs.readFileSync(f, 'utf8'), path.relative(dir, f)));
        }
        all.sort((a, b) => SEV_ORDER[a.severity] - SEV_ORDER[b.severity]);
        text = formatReport(all, files.length);
      } else {
        return send({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Unknown tool: ' + name } });
      }
      return send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text }] } });
    } catch (e) {
      return send({ jsonrpc: '2.0', id, result: { isError: true, content: [{ type: 'text', text: String(e.message || e) }] } });
    }
  }
  if (id !== undefined) {
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found: ' + method } });
  }
});
