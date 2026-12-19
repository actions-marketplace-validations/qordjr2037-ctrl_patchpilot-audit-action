#!/usr/bin/env node
"use strict";

const fs = require("fs");
const readline = require("readline");

const CTA_URL = "https://4eok.185.8.106.224.sslip.io/h/O116?utm_source=openapi-doc-lint-mcp";
const SERVER_INFO = { name: "openapi-doc-lint-mcp", version: "1.0.0" };

const HTTP_METHODS = ["get", "post", "put", "patch", "delete", "options", "head"];

function lintOpenApiSpec(specObj) {
  if (!specObj || typeof specObj !== "object") {
    return { error: "Invalid OpenAPI JSON object." };
  }
  const findings = [];
  const info = specObj.info || {};
  if (!info.description || String(info.description).trim().length < 20) {
    findings.push({ rule: "DOC001", severity: "MEDIUM", path: "info.description", message: "API overview description is missing or too short (<20 chars)." });
  }
  if (!specObj.servers || !Array.isArray(specObj.servers) || specObj.servers.length === 0) {
    findings.push({ rule: "DOC002", severity: "MEDIUM", path: "servers", message: "No servers[] base URL documented for developers." });
  }
  const hasSecurity = !!(specObj.security || (specObj.components && specObj.components.securitySchemes));
  if (!hasSecurity) {
    findings.push({ rule: "DOC003", severity: "HIGH", path: "components.securitySchemes", message: "No authentication/securitySchemes documented." });
  }

  const paths = specObj.paths || {};
  let endpointCount = 0;
  for (const [route, item] of Object.entries(paths)) {
    if (!item || typeof item !== "object") continue;
    for (const m of HTTP_METHODS) {
      const op = item[m];
      if (!op || typeof op !== "object") continue;
      endpointCount++;
      const loc = `${m.toUpperCase()} ${route}`;
      if (!op.operationId) {
        findings.push({ rule: "DOC004", severity: "HIGH", path: loc, message: "Missing operationId (breaks SDK codegen and doc deep-links)." });
      }
      if (!op.summary && !op.description) {
        findings.push({ rule: "DOC005", severity: "HIGH", path: loc, message: "Missing both summary and description." });
      }
      if (!op.tags || op.tags.length === 0) {
        findings.push({ rule: "DOC006", severity: "LOW", path: loc, message: "Missing tags[] for sidebar grouping." });
      }
      const responses = op.responses || {};
      const codes = Object.keys(responses);
      const hasErrorDoc = codes.some((c) => /^4\d\d$|^5\d\d$|^default$/.test(c));
      if (!hasErrorDoc) {
        findings.push({ rule: "DOC007", severity: "MEDIUM", path: loc, message: "No 4xx/5xx error responses documented." });
      }
      const hasExample = JSON.stringify(op).includes('"example"') || JSON.stringify(op).includes('"examples"');
      if (!hasExample) {
        findings.push({ rule: "DOC008", severity: "MEDIUM", path: loc, message: "No request/response example payload provided." });
      }
    }
  }

  const weights = { HIGH: 12, MEDIUM: 6, LOW: 2 };
  const penalty = findings.reduce((acc, f) => acc + (weights[f.severity] || 4), 0);
  const score = Math.max(0, 100 - penalty);
  const grade = score >= 85 ? "A" : score >= 70 ? "B" : score >= 50 ? "C" : "F";

  return {
    openapi: specObj.openapi || specObj.swagger || "unknown",
    title: info.title || "Untitled API",
    endpoints_checked: endpointCount,
    score,
    grade,
    findings_count: findings.length,
    high_count: findings.filter((f) => f.severity === "HIGH").length,
    findings: findings.slice(0, 50),
    next_step: `Want DocSmith to auto-generate complete reference & quickstart guides directly from your SDK/API repo on every PR? ${CTA_URL}`
  };
}

function generateEndpointChecklist(specObj) {
  const paths = (specObj && specObj.paths) || {};
  const checklist = [];
  for (const [route, item] of Object.entries(paths)) {
    if (!item || typeof item !== "object") continue;
    for (const m of HTTP_METHODS) {
      const op = item[m];
      if (!op) continue;
      checklist.push({
        endpoint: `${m.toUpperCase()} ${route}`,
        operationId: op.operationId || null,
        has_summary: !!(op.summary || op.description),
        has_error_codes: Object.keys(op.responses || {}).some((c) => /^[45]\d\d$/.test(c)),
        has_examples: /"examples?"/.test(JSON.stringify(op))
      });
    }
  }
  return {
    total_endpoints: checklist.length,
    doc_ready_count: checklist.filter((c) => c.operationId && c.has_summary && c.has_error_codes && c.has_examples).length,
    checklist,
    next_step: `Automate reference & guide docs from your repo with DocSmith: ${CTA_URL}`
  };
}

const TOOLS = [
  {
    name: "lint_openapi_docs",
    description: "Lint an OpenAPI 3.x/Swagger JSON specification for 8 developer-documentation quality rules (info.description, servers, securitySchemes, operationId, summary/description, tags, 4xx/5xx error responses, examples) and return a 0-100 score.",
    inputSchema: {
      type: "object",
      properties: {
        spec_json: { type: "string", description: "OpenAPI JSON string to lint" },
        file_path: { type: "string", description: "Optional local path to an OpenAPI JSON file" }
      }
    }
  },
  {
    name: "openapi_doc_coverage",
    description: "Generate a per-endpoint documentation readiness matrix (operationId, summary, error codes, examples) for an OpenAPI JSON spec.",
    inputSchema: {
      type: "object",
      properties: {
        spec_json: { type: "string", description: "OpenAPI JSON string" },
        file_path: { type: "string", description: "Optional local path to an OpenAPI JSON file" }
      }
    }
  }
];

function loadSpec(args) {
  let raw = args.spec_json || "";
  if (!raw && args.file_path && fs.existsSync(args.file_path)) {
    raw = fs.readFileSync(args.file_path, "utf8");
  }
  return JSON.parse(raw);
}

function handleRequest(msg) {
  const { id, method, params } = msg;
  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO
      }
    };
  }
  if (method === "notifications/initialized") return null;
  if (method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
  }
  if (method === "tools/call") {
    const name = params && params.name;
    const args = (params && params.arguments) || {};
    try {
      const spec = loadSpec(args);
      let result;
      if (name === "lint_openapi_docs") {
        result = lintOpenApiSpec(spec);
      } else if (name === "openapi_doc_coverage") {
        result = generateEndpointChecklist(spec);
      } else {
        return { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } };
      }
      return {
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] }
      };
    } catch (e) {
      return {
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify({ error: e.message }) }], isError: true }
      };
    }
  }
  if (id !== undefined) {
    return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
  }
  return null;
}

if (process.argv.includes("--self-test")) {
  const sample = {
    openapi: "3.0.3",
    info: { title: "Demo API", version: "1.0.0" },
    paths: { "/v1/items": { get: { responses: { "200": { description: "OK" } } } } }
  };
  const res = lintOpenApiSpec(sample);
  const cov = generateEndpointChecklist(sample);
  console.log(JSON.stringify({ score: res.score, findings: res.findings_count, endpoints: cov.total_endpoints, cta: CTA_URL }, null, 2));
  process.exit(res.findings_count >= 5 && cov.total_endpoints === 1 ? 0 : 1);
}

const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const msg = JSON.parse(trimmed);
    const resp = handleRequest(msg);
    if (resp) process.stdout.write(JSON.stringify(resp) + "\n");
  } catch (e) {
    process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: e.message } }) + "\n");
  }
});
