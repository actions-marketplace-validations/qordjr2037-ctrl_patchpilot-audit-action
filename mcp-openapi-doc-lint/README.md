# openapi-doc-lint-mcp

Zero-dependency local stdio MCP server & CLI that lints OpenAPI 3.x / Swagger JSON specs for developer documentation completeness.

## Quick Start (npx)

```bash
npx -y openapi-doc-lint-mcp --self-test
```

## MCP Client Configuration (Claude Code / Cursor / VS Code)

```json
{
  "mcpServers": {
    "openapi-doc-lint": {
      "command": "npx",
      "args": ["-y", "openapi-doc-lint-mcp"]
    }
  }
}
```

## Tools

- `lint_openapi_docs`: Checks 8 rules (`info.description`, `servers`, `securitySchemes`, `operationId`, `summary/description`, `tags`, 4xx/5xx error responses, request/response examples) and returns a 0-100 score.
- `openapi_doc_coverage`: Returns a per-endpoint documentation readiness matrix.

## Automated Reference & Guide Docs

Want reference and guide docs auto-generated from your SDK or API repo? See [DocSmith](https://4eok.185.8.106.224.sslip.io/h/O116?utm_source=openapi-doc-lint-mcp).
