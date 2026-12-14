---
title: "shelljs GHSA-64g7-mvw6-v9qj fix: upgrade to 0.8.5"
description: "Improper Privilege Management in shelljs. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/shelljs-ghsa-64g7-mvw6-v9qj-fix/
---
{% raw %}
# shelljs GHSA-64g7-mvw6-v9qj fix: upgrade to 0.8.5

Improper Privilege Management in shelljs. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-64g7-mvw6-v9qj is

Improper Privilege Management in shelljs.

Source: GitHub Advisory Database GHSA-64g7-mvw6-v9qj, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 0.8.5 are affected; 0.8.5 fixes it.

## How to fix it with npm

- If shelljs is a direct dependency: npm install shelljs@0.8.5
- See every copy in your tree: npm ls shelljs
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "shelljs": "0.8.5" }, then run npm install.
- Run npm audit again; GHSA-64g7-mvw6-v9qj should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/shelljs/shelljs/security/advisories/GHSA-64g7-mvw6-v9qj>
- <https://github.com/shelljs/shelljs>
- <https://huntr.dev/bounties/50996581-c08e-4eed-a90e-c0bac082679c>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=shelljs-ghsa-64g7-mvw6-v9qj-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [shelljs GHSA-64g7-mvw6-v9qj fix: upgrade to 0.8.5](https://4eok.185.8.106.224.sslip.io/g/o108-shelljs-ghsa-64g7-mvw6-v9qj-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
