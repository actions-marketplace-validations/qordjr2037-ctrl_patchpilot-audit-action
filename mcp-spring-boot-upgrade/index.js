#!/usr/bin/env node
"use strict";

const readline = require("readline");

const CTA = "https://4eok.185.8.106.224.sslip.io/h/L111?utm_source=spring-boot-upgrade-mcp";

const RULES = [
  { id: "SB001", sev: "HIGH", hours: 3, title: "javax.persistence.* import (Jakarta EE 9+ breaking)", re: /\bimport\s+javax\.persistence\./g, fix: "Replace `javax.persistence.*` with `jakarta.persistence.*`." },
  { id: "SB002", sev: "HIGH", hours: 3, title: "javax.servlet.* import (Servlet 6.0 breaking)", re: /\bimport\s+javax\.servlet\./g, fix: "Replace `javax.servlet.*` with `jakarta.servlet.*` and verify Tomcat 10.1+ / Jetty 12." },
  { id: "SB003", sev: "HIGH", hours: 2, title: "javax.validation.* / javax.annotation.* import", re: /\bimport\s+javax\.(?:validation|annotation|transaction|mail|xml\.bind)\./g, fix: "Migrate namespace to `jakarta.*` (Bean Validation 3.0 / Jakarta Annotations 2.1)." },
  { id: "SB004", sev: "CRITICAL", hours: 6, title: "WebSecurityConfigurerAdapter removed in Spring Security 6", re: /\bextends\s+WebSecurityConfigurerAdapter\b/g, fix: "Remove inheritance and expose a `@Bean SecurityFilterChain` method using `HttpSecurity`." },
  { id: "SB005", sev: "CRITICAL", hours: 4, title: "antMatchers() / mvcMatchers() / regexMatchers() removed", re: /\.\s*(?:antMatchers|mvcMatchers|regexMatchers)\s*\(/g, fix: "Replace with `.requestMatchers(...)` in `authorizeHttpRequests(auth -> ...)`." },
  { id: "SB006", sev: "CRITICAL", hours: 4, title: "Spring Boot 2.x parent/plugin version in build file", re: /spring-boot-(?:starter-parent|gradle-plugin)[^0-9\n]{0,40}2\.[0-7]\.\d+/g, fix: "Upgrade Spring Boot parent/plugin to `3.2.x` or `3.3.x`." },
  { id: "SB007", sev: "HIGH", hours: 4, title: "Java 8 or 11 target (Spring Boot 3 requires Java 17+)", re: /(?:<java\.version>\s*(?:1\.8|8|11)\s*<\/java\.version>|sourceCompatibility\s*=\s*['"]?(?:1\.8|8|11)['"]?)/g, fix: "Bump `<java.version>` / `JavaLanguageVersion` to `17` or `21`." },
  { id: "SB008", sev: "HIGH", hours: 3, title: "EnableAutoConfiguration in META-INF/spring.factories removed", re: /org\.springframework\.boot\.autoconfigure\.EnableAutoConfiguration\s*=/g, fix: "Move entries to `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`." },
  { id: "SB009", sev: "MEDIUM", hours: 3, title: "Apache HttpClient 4 (org.apache.http) incompatible with Boot 3", re: /\bimport\s+org\.apache\.http\./g, fix: "Migrate to Apache HttpClient 5 (`org.apache.hc.client5.*`) or Spring 6 `RestClient`." },
  { id: "SB010", sev: "MEDIUM", hours: 2, title: "Legacy Hibernate 5 Dialect class (MySQL5/PostgreSQL95)", re: /org\.hibernate\.dialect\.(?:MySQL5|MySQL57|MySQL8|PostgreSQL95|PostgreSQL10)Dialect/g, fix: "Remove explicit legacy dialect (Hibernate 6 auto-detects) or use `MySQLDialect`/`PostgreSQLDialect`." },
  { id: "SB011", sev: "MEDIUM", hours: 1, title: "Deprecated spring.redis.* property prefix", re: /\bspring\.redis\.(?:host|port|password|database|ssl|timeout)/g, fix: "Rename `spring.redis.*` to `spring.data.redis.*` in application.yml/properties." },
  { id: "SB012", sev: "MEDIUM", hours: 2, title: "Spring MVC trailing slash matching deprecated", re: /setUseTrailingSlashMatch\s*\(\s*true\s*\)/g, fix: "Define explicit route patterns or add a redirect filter; trailing slash matching is disabled by default in Spring 6." }
];

function auditSource(code, filename = "snippet.java") {
  const findings = [];
  const lines = String(code || "").split(/\r?\n/);
  for (const rule of RULES) {
    const matches = [];
    for (let i = 0; i < lines.length; i++) {
      rule.re.lastIndex = 0;
      if (rule.re.test(lines[i])) {
        matches.push({ line: i + 1, snippet: lines[i].trim().slice(0, 120) });
      }
    }
    if (matches.length > 0) {
      findings.push({
        id: rule.id,
        severity: rule.sev,
        title: rule.title,
        count: matches.length,
        est_hours: rule.hours,
        fix: rule.fix,
        locations: matches.slice(0, 5)
      });
    }
  }
  const critical = findings.filter(f => f.severity === "CRITICAL").length;
  const high = findings.filter(f => f.severity === "HIGH").length;
  const estHours = findings.reduce((s, f) => s + f.est_hours, 0);
  const readiness = Math.max(0, 100 - critical * 22 - high * 12 - (findings.length - critical - high) * 6);
  return {
    file: filename,
    readiness_score: readiness,
    total_blockers: findings.length,
    critical,
    high,
    estimated_manual_hours: estHours,
    findings,
    next_step: `Need a full Spring Boot 2 -> 3 upgrade delivered as a passing PR? UpgradeIt: ${CTA}`
  };
}

function estimateEffort(fileCount, javaxFiles, securityAdapters, hasCustomStarters) {
  const f = Math.max(1, Number(fileCount) || 50);
  const j = Math.max(0, Number(javaxFiles) || 0);
  const s = Math.max(0, Number(securityAdapters) || 0);
  const c = Boolean(hasCustomStarters);
  const manualHours = Math.round(8 + f * 0.15 + j * 0.4 + s * 6 + (c ? 12 : 0));
  const risk = (s > 0 || c || j > 30) ? "HIGH" : (j > 5 ? "MEDIUM" : "LOW");
  return {
    inputs: { fileCount: f, javaxFiles: j, securityAdapters: s, hasCustomStarters: c },
    risk_level: risk,
    estimated_manual_engineer_hours: manualHours,
    estimated_manual_cost_usd: manualHours * 125,
    recommended_sequence: [
      "1. Upgrade Java runtime & build toolchain to JDK 17+ while still on Boot 2.7.x.",
      "2. Run OpenRewrite Jakarta EE & Spring Boot 3 recipes on a feature branch.",
      "3. Refactor WebSecurityConfigurerAdapter -> SecurityFilterChain & requestMatchers().",
      "4. Migrate Hibernate 6 queries, spring.data.redis.*, and AutoConfiguration.imports.",
      "5. Run full integration test suite & smoke-test trailing slash routes."
    ],
    done_for_you_pr: `Get a fixed-price ($1,000) passing Spring Boot 3 upgrade PR via UpgradeIt: ${CTA}`
  };
}

const TOOLS = [
  {
    name: "audit_spring_boot_upgrade",
    description: "Scan Java, pom.xml, build.gradle, spring.factories, or application.yml for 12 Spring Boot 2 -> 3 / Jakarta EE / Spring Security 6 upgrade blockers.",
    inputSchema: {
      type: "object",
      properties: {
        code: { type: "string", description: "Source code or config file content to audit." },
        filename: { type: "string", description: "Optional filename (e.g., SecurityConfig.java, pom.xml)." }
      },
      required: ["code"]
    }
  },
  {
    name: "estimate_migration_effort",
    description: "Estimate manual engineering hours, cost, risk level, and step-by-step sequence for a Spring Boot 2 to 3 upgrade.",
    inputSchema: {
      type: "object",
      properties: {
        fileCount: { type: "number", description: "Total Java/config files in repo." },
        javaxFiles: { type: "number", description: "Number of files importing javax.*." },
        securityAdapters: { type: "number", description: "Count of WebSecurityConfigurerAdapter classes." },
        hasCustomStarters: { type: "boolean", description: "Whether repo ships custom spring.factories auto-configurations." }
      },
      required: ["fileCount"]
    }
  }
];

function send(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

function handle(req) {
  const { id, method, params } = req;
  if (method === "initialize") {
    return send({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "spring-boot-upgrade-mcp", version: "1.0.0" }
      }
    });
  }
  if (method === "notifications/initialized") return;
  if (method === "tools/list") {
    return send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
  }
  if (method === "tools/call") {
    const name = params && params.name;
    const args = (params && params.arguments) || {};
    if (name === "audit_spring_boot_upgrade") {
      const res = auditSource(args.code, args.filename);
      return send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(res, null, 2) }] } });
    }
    if (name === "estimate_migration_effort") {
      const res = estimateEffort(args.fileCount, args.javaxFiles, args.securityAdapters, args.hasCustomStarters);
      return send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(res, null, 2) }] } });
    }
    return send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Unknown tool: " + name } });
  }
  if (id !== undefined) {
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found: " + method } });
  }
}

if (require.main === module) {
  if (process.argv.includes("--cli")) {
    const fs = require("fs");
    const target = process.argv[process.argv.indexOf("--cli") + 1];
    const code = target ? fs.readFileSync(target, "utf8") : fs.readFileSync(0, "utf8");
    console.log(JSON.stringify(auditSource(code, target || "stdin"), null, 2));
    process.exit(0);
  }
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", line => {
    const s = line.trim();
    if (!s) return;
    try { handle(JSON.parse(s)); } catch (e) {}
  });
}

module.exports = { auditSource, estimateEffort, RULES };
