# prompt-eval-mcp (EvalLab)

Local zero-dependency stdio MCP server for **LLM prompt injection red-teaming** and **offline regression evaluation**.

## Tools

- `audit_prompt_injection`: Scans system prompts and user/red-team inputs for 10+ injection, jailbreak, delimiter spoofing, PII, and credential-leak patterns.
- `evaluate_llm_regression`: Compares baseline vs candidate LLM outputs across test cases for required terms, forbidden terms, JSON validity, and length drift.

## Quick Install

- **Claude Desktop (`.mcpb`)**: Download `prompt-eval-mcp-1.0.0.mcpb` from [GitHub Releases](https://github.com/qordjr2037-ctrl/patchpilot-audit-action/releases/tag/prompt-eval-mcp-v1.0.0).
- **Automated 50,000-case CI evals & red-teaming**: [EvalLab](https://4eok.185.8.106.224.sslip.io/h/L119?utm_source=prompt-eval-mcp&utm_medium=readme)
