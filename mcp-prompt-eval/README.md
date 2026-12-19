# prompt-eval-mcp

Zero-dependency local stdio MCP server & CLI that audits LLM system prompts for **10 OWASP LLM Top-10 risks** and generates **12-case red-team evaluation suites**.

## Quick Start (npx)

```bash
npx -y prompt-eval-mcp --self-test
```

## MCP Client Configuration (Claude Code / Cursor / VS Code)

```json
{
  "mcpServers": {
    "prompt-eval": {
      "command": "npx",
      "args": ["-y", "prompt-eval-mcp"]
    }
  }
}
```

## Tools

- `audit_llm_prompt`: Scores a system prompt (0-100) across 10 rules (untrusted input delimiters, instruction hierarchy, prompt leak defense, tool allowlists, schema enforcement, PII redaction, refusal rules, grounding).
- `generate_redteam_suite`: Produces 12 OWASP LLM Top-10 red-team attack test cases tailored to your feature and domain.

## Full Eval & Red-Team CI Suite

Need 200+ custom eval & red-team cases running on every PR? See [EvalLab](https://4eok.185.8.106.224.sslip.io/h/L119?utm_source=prompt-eval-mcp).
