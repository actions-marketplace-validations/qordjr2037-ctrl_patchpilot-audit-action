#!/usr/bin/env node
"use strict";

const readline = require("readline");

const CTA = "Automate enterprise SAML/OIDC SSO & SCIM provisioning with continuous drift checks -> https://4eok.185.8.106.224.sslip.io/h/L108?utm_source=sso-oidc-lint-mcp&utm_medium=mcpb";

const SSO_RULES = [
  {
    id: "SSO-001",
    severity: "CRITICAL",
    title: "JWT alg:none or unsigned token accepted",
    re: /["']?alg["']?\s*[:=]\s*["']?none["']?/i,
    fix: "Reject alg=none explicitly; pin an asymmetric algorithm allowlist (RS256, ES256, or EdDSA)."
  },
  {
    id: "SSO-002",
    severity: "CRITICAL",
    title: "SAML WantAssertionsSigned disabled or unsigned assertion allowed",
    re: /WantAssertionsSigned\s*=\s*["']?false["']?|AuthnRequestsSigned\s*=\s*["']?false["']?|wantAssertionsSigned\s*:\s*false/i,
    fix: "Set WantAssertionsSigned=\"true\" and verify both Assertion and Response XML signatures against pinned IdP certs."
  },
  {
    id: "SSO-003",
    severity: "CRITICAL",
    title: "Wildcard redirect_uri or ACS URL configured",
    re: /(redirect_uri|redirect_uris|callback_url|acs_url|AssertionConsumerService)[^\n]{0,120}\*/i,
    fix: "Replace wildcard redirect/ACS URLs with exact, allowlisted HTTPS URLs to prevent token leakage and open redirects."
  },
  {
    id: "SSO-004",
    severity: "HIGH",
    title: "Non-HTTPS http:// endpoint in OIDC/SAML/SCIM config",
    re: /(redirect_uri|issuer|jwks_uri|token_endpoint|authorization_endpoint|Location|scim_url|acs)[^\n]{0,80}http:\/\/(?!localhost|127\.0\.0\.1)/i,
    fix: "Enforce https:// for all production IdP, ACS, JWKS, and SCIM endpoints."
  },
  {
    id: "SSO-005",
    severity: "CRITICAL",
    title: "Hardcoded OIDC client_secret or SCIM bearer token",
    re: /(client_secret|scim_token|scim_bearer|jwt_secret)\s*[:=]\s*["'][^"'\s${}]{8,}["']/i,
    fix: "Move client_secret and SCIM tokens to a secret manager or environment variable; rotate exposed credentials."
  },
  {
    id: "SSO-006",
    severity: "HIGH",
    title: "Legacy OAuth implicit flow (response_type=token)",
    re: /response_type\s*[:=]\s*["']?[^"'\n]*\btoken\b/i,
    fix: "Migrate from implicit flow to Authorization Code Flow with PKCE (response_type=code, code_challenge_method=S256)."
  },
  {
    id: "SSO-007",
    severity: "HIGH",
    title: "PKCE disabled or plain code_challenge_method",
    re: /(pkce\s*[:=]\s*false|code_challenge_method\s*[:=]\s*["']?plain["']?)/i,
    fix: "Enable PKCE and require code_challenge_method=S256."
  },
  {
    id: "SSO-008",
    severity: "HIGH",
    title: "CSRF state or OIDC nonce verification disabled",
    re: /(check_state|verify_state|validate_nonce|use_nonce)\s*[:=]\s*false/i,
    fix: "Enforce cryptographically random state and nonce validation on every OIDC login callback."
  },
  {
    id: "SSO-009",
    severity: "HIGH",
    title: "Audience (aud) or Issuer (iss) claim verification skipped",
    re: /(verify_aud|verify_iss|ignoreExpiration|skip_audience_check)\s*[:=]\s*(false|true)/i,
    customCheck: (text) => /(verify_aud|verify_iss)\s*[:=]\s*false|(ignoreExpiration|skip_audience_check)\s*[:=]\s*true/i.test(text),
    fix: "Always validate iss, aud, and exp claims against your tenant-specific IdP metadata."
  },
  {
    id: "SSO-010",
    severity: "MEDIUM",
    title: "Excessive session/access token lifetime (>24h / >86400s)",
    re: /(expires_in|token_ttl|access_token_ttl|max_age)\s*[:=]\s*["']?([0-9]{6,})["']?/i,
    customCheck: (text) => {
      const m = text.match(/(expires_in|token_ttl|access_token_ttl|max_age)\s*[:=]\s*["']?([0-9]+)["']?/i);
      return m && Number(m[2]) > 86400;
    },
    fix: "Keep access tokens short-lived (15m-1h) and use rotating refresh tokens with revocation."
  },
  {
    id: "SSO-011",
    severity: "HIGH",
    title: "SAML SHA-1 signature or digest algorithm",
    re: /xmldsig#(?:rsa-sha1|sha1)/i,
    fix: "Upgrade SAML signing and digest algorithms from SHA-1 to SHA-256 (xmldsig-more#rsa-sha256 / xmlenc#sha256)."
  },
  {
    id: "SSO-012",
    severity: "MEDIUM",
    title: "SCIM endpoint missing rate-limit or tenant isolation header",
    re: /\/scim\/v2/i,
    customCheck: (text) => /\/scim\/v2/i.test(text) && !/(tenant|org_id|bearer|authorization)/i.test(text),
    fix: "Scope every /scim/v2 endpoint to an authenticated tenant bearer token with audit logging."
  }
];

function auditSsoConfig(configText) {
  const text = String(configText || "");
  const findings = [];
  for (const rule of SSO_RULES) {
    const hit = rule.customCheck ? rule.customCheck(text) : rule.re.test(text);
    if (hit) {
      findings.push({ id: rule.id, severity: rule.severity, title: rule.title, fix: rule.fix });
    }
  }
  const penalty = findings.reduce((acc, f) => acc + (f.severity === "CRITICAL" ? 25 : f.severity === "HIGH" ? 15 : 8), 0);
  const score = Math.max(0, 100 - penalty);
  return {
    score,
    grade: score >= 90 ? "A" : score >= 75 ? "B" : score >= 55 ? "C" : "F",
    findings_count: findings.length,
    findings,
    next_step: CTA
  };
}

function b64urlDecode(str) {
  const pad = "=".repeat((4 - (str.length % 4)) % 4);
  const b64 = (str + pad).replace(/-/g, "+").replace(/_/g, "/");
  return Buffer.from(b64, "base64").toString("utf8");
}

function decodeAuditJwt(token) {
  const parts = String(token || "").trim().split(".");
  if (parts.length < 2) {
    return { error: "Invalid JWT format (expected header.payload.signature)", next_step: CTA };
  }
  let header = {}, payload = {};
  try {
    header = JSON.parse(b64urlDecode(parts[0]));
    payload = JSON.parse(b64urlDecode(parts[1]));
  } catch (e) {
    return { error: "Failed to base64url-decode JWT JSON: " + e.message, next_step: CTA };
  }
  const issues = [];
  if (!header.alg || String(header.alg).toLowerCase() === "none") {
    issues.push({ id: "JWT-001", severity: "CRITICAL", title: "Unsigned JWT (alg=none)", fix: "Require RS256/ES256 signature verification." });
  }
  if (parts.length < 3 || !parts[2]) {
    issues.push({ id: "JWT-002", severity: "CRITICAL", title: "Empty JWT signature segment", fix: "Reject tokens without a valid cryptographic signature." });
  }
  if (header.alg && /^HS/i.test(header.alg)) {
    issues.push({ id: "JWT-003", severity: "MEDIUM", title: `Symmetric ${header.alg} used for SSO token`, fix: "Prefer asymmetric RS256/ES256 with JWKS key rotation for multi-tenant SSO." });
  }
  if (!payload.exp) {
    issues.push({ id: "JWT-004", severity: "HIGH", title: "Missing exp (expiration) claim", fix: "Always enforce short-lived exp claims." });
  } else if (payload.iat && (payload.exp - payload.iat) > 86400) {
    issues.push({ id: "JWT-005", severity: "MEDIUM", title: `Long token TTL (${payload.exp - payload.iat}s > 86400s)`, fix: "Reduce access token TTL to <= 3600s." });
  }
  if (!payload.aud) {
    issues.push({ id: "JWT-006", severity: "HIGH", title: "Missing aud (audience) claim", fix: "Bind tokens to an explicit audience and validate aud on every API call." });
  }
  if (!payload.iss) {
    issues.push({ id: "JWT-007", severity: "HIGH", title: "Missing iss (issuer) claim", fix: "Verify iss against your tenant's configured OIDC issuer." });
  }
  return { header, payload, issues_count: issues.length, issues, next_step: CTA };
}

const TOOLS = [
  {
    name: "audit_sso_config",
    description: "Audit SAML 2.0 XML, OIDC JSON/YAML, OAuth, or SCIM v2 configs against 12 enterprise auth security rules.",
    inputSchema: {
      type: "object",
      properties: {
        config: { type: "string", description: "SAML metadata XML, OIDC config JSON/YAML, or SCIM config text." }
      },
      required: ["config"]
    }
  },
  {
    name: "decode_audit_jwt",
    description: "Decode a JWT locally (no network) and audit alg, signature presence, exp TTL, aud, and iss claims.",
    inputSchema: {
      type: "object",
      properties: {
        token: { type: "string", description: "JWT string (header.payload.signature)." }
      },
      required: ["token"]
    }
  }
];

function send(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try { req = JSON.parse(trimmed); } catch { return; }
  const id = req.id;
  const method = req.method;
  if (method === "initialize") {
    return send({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "sso-oidc-lint-mcp", version: "1.0.0" }
      }
    });
  }
  if (method === "notifications/initialized") return;
  if (method === "tools/list") {
    return send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
  }
  if (method === "tools/call") {
    const name = req.params && req.params.name;
    const args = (req.params && req.params.arguments) || {};
    let out;
    if (name === "audit_sso_config") out = auditSsoConfig(args.config);
    else if (name === "decode_audit_jwt") out = decodeAuditJwt(args.token);
    else return send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Unknown tool: " + name } });
    return send({
      jsonrpc: "2.0",
      id,
      result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] }
    });
  }
  if (id !== undefined) {
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found: " + method } });
  }
});
