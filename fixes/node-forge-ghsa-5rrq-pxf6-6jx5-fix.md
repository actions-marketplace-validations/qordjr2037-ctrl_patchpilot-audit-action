---
title: "node-forge GHSA-5rrq-pxf6-6jx5 fix: upgrade to 1.0.0"
description: "Prototype Pollution in node-forge debug API.. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major…"
permalink: /fixes/node-forge-ghsa-5rrq-pxf6-6jx5-fix/
---
{% raw %}
# node-forge GHSA-5rrq-pxf6-6jx5 fix: upgrade to 1.0.0

Prototype Pollution in node-forge debug API.. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major…

## What GHSA-5rrq-pxf6-6jx5 is

Prototype Pollution in node-forge debug API..

Source: GitHub Advisory Database GHSA-5rrq-pxf6-6jx5, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 1.0.0 are affected; 1.0.0 fixes it.

## How to fix it with npm

- If node-forge is a direct dependency: npm install node-forge@1.0.0
- See every copy in your tree: npm ls node-forge
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "node-forge": "1.0.0" }, then run npm install.
- Run npm audit again; GHSA-5rrq-pxf6-6jx5 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 1, reaching 1.0.0 is a major upgrade and may need code changes.

## References

- <https://github.com/digitalbazaar/forge/security/advisories/GHSA-5rrq-pxf6-6jx5>
- <https://github.com/digitalbazaar/forge>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=node-forge-ghsa-5rrq-pxf6-6jx5-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [node-forge GHSA-5rrq-pxf6-6jx5 fix: upgrade to 1.0.0](https://4eok.185.8.106.224.sslip.io/g/o108-node-forge-ghsa-5rrq-pxf6-6jx5-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
