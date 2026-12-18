---
sitemap: false
noindex: true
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
## Related npm advisory fixes

- [shelljs CVE-2022-0144 fix: upgrade to 0.8.5](/patchpilot-audit-action/fixes/shelljs-cve-2022-0144-fix/)
- [showdown GHSA-h6mq-3cj6-h738 fix: upgrade to 1.9.1](/patchpilot-audit-action/fixes/showdown-ghsa-h6mq-3cj6-h738-fix/)
- [simple-git CVE-2022-24066 fix: upgrade to 3.5.0](/patchpilot-audit-action/fixes/simple-git-cve-2022-24066-fix/)
- [shell-quote CVE-2026-13311 fix: upgrade to 1.9.0](/patchpilot-audit-action/fixes/shell-quote-cve-2026-13311-fix/)
- [simple-git CVE-2022-24433 fix: upgrade to 3.3.0](/patchpilot-audit-action/fixes/simple-git-cve-2022-24433-fix/)
- [shell-quote CVE-2021-42740 fix: upgrade to 1.7.3](/patchpilot-audit-action/fixes/shell-quote-cve-2021-42740-fix/)
- [simple-git CVE-2022-25860 fix: upgrade to 3.16.0](/patchpilot-audit-action/fixes/simple-git-cve-2022-25860-fix/)
- [sharp GHSA-54xq-cgqr-rpm3 fix: upgrade to 0.32.6](/patchpilot-audit-action/fixes/sharp-ghsa-54xq-cgqr-rpm3-fix/)
- [simple-git CVE-2022-25912 fix: upgrade to 3.15.0](/patchpilot-audit-action/fixes/simple-git-cve-2022-25912-fix/)
- [sharp CVE-2026-114113 fix: upgrade to 0.35.0](/patchpilot-audit-action/fixes/sharp-cve-2026-114113-fix/)
- [simple-git CVE-2026-102826 fix: upgrade to 4.0.0](/patchpilot-audit-action/fixes/simple-git-cve-2026-102826-fix/)
- [sharp CVE-2022-29256 fix: upgrade to 0.30.5](/patchpilot-audit-action/fixes/sharp-cve-2022-29256-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
