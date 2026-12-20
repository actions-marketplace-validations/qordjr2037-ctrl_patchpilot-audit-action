# npm audit summary (GitHub Action)

> **[Try Free Online npm Audit Checker (Zero Install)](https://qordjr2037-ctrl.github.io/patchpilot-audit-action/)** — paste `npm audit --json` for an instant breaking-upgrade table & 1-click free AI patch plan (<60s).

Runs `npm audit` in your workflow and writes a readable table to the job summary: each vulnerable npm package, its severity, the installed range, the version that fixes it, and whether that fix is a major-version upgrade that may break your code.

No workflow yet? Paste your `npm audit --json` output into the [free audit summary page](https://qordjr2037-ctrl.github.io/patchpilot-audit-action/audit-report/) and get the same table in your browser. Per-advisory fix commands are in the [npm vulnerability fix notes](https://qordjr2037-ctrl.github.io/patchpilot-audit-action/fixes/).

No node or npm install at hand? [npm audit online](https://4eok.185.8.106.224.sslip.io/tools/npm-audit-online/) takes a pasted `package-lock.json` and lists the vulnerable packages with the version that fixes each one (OSV.dev data).

## Usage

```yaml
name: audit
on: [push, pull_request]
jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: qordjr2037-ctrl/patchpilot-audit-action@v1
        with:
          working-directory: .   # folder with package.json + package-lock.json
          fail-on: high          # none | low | moderate | high | critical
```

Output `total` holds the number of vulnerable packages.

## Command line

Run it in any folder that has `package.json` and `package-lock.json`:

```sh
npx patchpilot-audit
npx patchpilot-audit --fail-on high
```

The same CLI also runs straight from GitHub: `npx github:qordjr2037-ctrl/patchpilot-audit-action`.

It runs `npm audit --json` and prints the same table to the terminal. `--file audit.json` reads a saved report instead.

## Upgrade plan (--plan)

```sh
npx github:qordjr2037-ctrl/patchpilot-audit-action --plan
```

Prints the order to apply the fixes: `npm audit fix` first, then each non-breaking `npm install pkg@version`, then each breaking major upgrade, then a `package.json` `overrides` block for transitive packages that have no direct fix. Without a key it shows the counts and the first step. The full plan needs a PatchPilot Pro key (USD 12 once, never expires): https://buy.polar.sh/polar_cl_iw7VGZvSvkqETX4aFsa8MlEGAN7Dl9BCcXjfF0PecLX . Pass it as `PATCHPILOT_KEY=<key>` or `--key <key>`. The key is checked against Polar's license API; nothing else leaves your machine. Details: <https://qordjr2037-ctrl.github.io/patchpilot-audit-action/pro/>

## Example summary

| Package | Severity | Installed range | Fix | Advisory |
|---|---|---|---|---|
| minimist | critical | <=0.2.3 | major upgrade: minimist@1.2.8 | Prototype Pollution in minimist |
| lodash | high | <=4.17.23 | upgrade: lodash@4.18.1 | Command Injection in lodash |

## MCP server (Claude Desktop / Claude Code / Cursor)

Listed in the official MCP Registry as `io.github.qordjr2037-ctrl/npm-audit-triage-mcp`. Exposes two local zero-dependency stdio tools (`triage_npm_audit_json`, `triage_npm_project`) so coding agents can separate safe `npm audit fix` updates from breaking major upgrades and transitive `overrides` before editing `package.json`:

- **Claude Desktop (`.mcpb` one-click bundle)**: download `npm-audit-triage-mcp-1.0.0.mcpb` from [Releases](https://github.com/qordjr2037-ctrl/patchpilot-audit-action/releases/tag/npm-audit-triage-mcp-v1.0.0).
- **Claude Code / Cursor**: `claude mcp add npm-audit-triage -- npx -y -p github:qordjr2037-ctrl/patchpilot-audit-action npm-audit-triage-mcp`

## Major upgrades that break the build

This action only reports. When a fix needs a major upgrade and your code breaks, [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=npm&utm_medium=readme&utm_campaign=audit-summary) (paid, made with AI) opens a pull request that upgrades the package, changes the code that broke, and waits for your CI to pass.


The same team runs twenty other small developer services (pull request security review, failing CI fixes, Terraform cost fixes, SSO/SCIM patches and more), each described on the [developer tools page](https://qordjr2037-ctrl.github.io/patchpilot-audit-action/tools/).

## Fix notes for common advisories

[FIXES.md](FIXES.md) lists fix notes for 1000 npm advisories (fixed version, install commands, breaking-change risk). The same notes are browsable as web pages at <https://qordjr2037-ctrl.github.io/patchpilot-audit-action/fixes/>.

## License

MIT


## 1-Click Free AI Dependency Patch Plan (Auto-Delivered in <60s)

Paste your `package.json` or `npm audit --json` in the **[free browser checker & 1-click patch plan](https://qordjr2037-ctrl.github.io/patchpilot-audit-action/)** (no signup required) or jump directly to [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github-readme).
