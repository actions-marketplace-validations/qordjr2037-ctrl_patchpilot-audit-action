# sso-oidc-lint-mcp

Zero-dependency local stdio MCP server for auditing **SAML 2.0 metadata XML, OIDC/OAuth configurations, JWTs, and SCIM v2 provisioning endpoints** across 12 enterprise security rules.

- **Free Browser Tool (no install):** https://qordjr2037-ctrl.github.io/patchpilot-audit-action/sso-oidc-lint/
- **Managed Enterprise SAML/OIDC SSO & SCIM (GateKey):** https://4eok.185.8.106.224.sslip.io/h/L108?utm_source=sso-oidc-lint-mcp&utm_medium=readme

## Tools
1. `audit_sso_config` — Detects `alg:none`, `WantAssertionsSigned="false"`, wildcard `redirect_uri`, non-HTTPS ACS/JWKS, hardcoded `client_secret`, implicit flow, missing PKCE/state/nonce, skipped `aud`/`iss` validation, SHA-1 SAML signatures, >24h token TTL, and unscoped SCIM endpoints.
2. `decode_audit_jwt` — Offline base64url JWT decoder + claim/algorithm security audit.
