# npmaudit (Go)

Go package and command that turn `npm audit --json` output into a severity-ordered Markdown table and tell you which fixes are plain upgrades and which are breaking major-version bumps. Useful in Go-based CI tools, bots and dashboards that check JavaScript projects.

```sh
npm audit --json > audit.json
go run github.com/qordjr2037-ctrl/patchpilot-audit-action/npmaudit/cmd/npmaudit@latest -fail-on high audit.json
```

```go
rep, err := npmaudit.Parse(f)          // npm 7+ "vulnerabilities" or npm 6 "advisories"
fmt.Print(rep.Markdown())              // table ordered critical -> info
for _, v := range rep.Breaking() {     // fixes that need a major upgrade
	fmt.Println(v.Name, v.Fix)
}
```

Example output:

| Package | Severity | Installed range | Fix | Advisory |
|---|---|---|---|---|
| minimist | critical | <=0.2.3 | major upgrade: mkdirp@1.0.4 | Prototype Pollution in minimist |
| lodash | high | <=4.17.20 | npm audit fix | Command Injection in lodash |

## Related

- No Go toolchain? Paste the same JSON into the [free npm audit summary page](https://qordjr2037-ctrl.github.io/patchpilot-audit-action/audit-report/) (runs in the browser).
- Fix notes for 1000 npm advisories: [npm vulnerability fix notes](https://qordjr2037-ctrl.github.io/patchpilot-audit-action/fixes/).
- GitHub Action that writes this table to the job summary: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action).
- Want a written upgrade plan for your lockfile instead (which majors to bump, in which order, what code changes)? [Dependency upgrade report, 19 USD](https://4eok.185.8.106.224.sslip.io/h/C105?utm_source=pkg.go.dev&utm_medium=readme&utm_campaign=npmaudit) — paid, prepared with AI.

MIT licensed.
