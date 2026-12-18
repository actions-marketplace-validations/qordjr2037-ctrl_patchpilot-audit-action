---
sitemap: false
noindex: true
title: "mysql2 GHSA-3f6p-5ww8-9rcr fix: upgrade to 3.22.0"
description: "MySQL2: Auth Plugin Downgrade to mysql_clear_password Leaks Plaintext Credentials. Affected versions, the fixed version, the npm commands to upgrade, and…"
permalink: /fixes/mysql2-ghsa-3f6p-5ww8-9rcr-fix/
---
{% raw %}
# mysql2 GHSA-3f6p-5ww8-9rcr fix: upgrade to 3.22.0

MySQL2: Auth Plugin Downgrade to mysql_clear_password Leaks Plaintext Credentials. Affected versions, the fixed version, the npm commands to upgrade, and…

## What GHSA-3f6p-5ww8-9rcr is

MySQL2: Auth Plugin Downgrade to mysql_clear_password Leaks Plaintext Credentials.

Source: GitHub Advisory Database GHSA-3f6p-5ww8-9rcr, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 3.22.0 are affected; 3.22.0 fixes it.

## How to fix it with npm

- If mysql2 is a direct dependency: npm install mysql2@3.22.0
- See every copy in your tree: npm ls mysql2
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "mysql2": "3.22.0" }, then run npm install.
- Run npm audit again; GHSA-3f6p-5ww8-9rcr should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 3, reaching 3.22.0 is a major upgrade and may need code changes.

## References

- <https://github.com/sidorares/node-mysql2/security/advisories/GHSA-3f6p-5ww8-9rcr>
- <https://github.com/sidorares/node-mysql2/issues/1617>
- <https://github.com/sidorares/node-mysql2/pull/4236>
- <https://github.com/sidorares/node-mysql2/commit/884bec56288d827939d0dd3f1f4ae476fbc8dbeb>
- <https://github.com/sidorares/node-mysql2>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=mysql2-ghsa-3f6p-5ww8-9rcr-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [mysql2 GHSA-3f6p-5ww8-9rcr fix: upgrade to 3.22.0](https://4eok.185.8.106.224.sslip.io/g/o108-mysql2-ghsa-3f6p-5ww8-9rcr-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [mysql2 CVE-2024-21511 fix: upgrade to 3.9.7](/patchpilot-audit-action/fixes/mysql2-cve-2024-21511-fix/)
- [mysql2 CVE-2024-21509 fix: upgrade to 3.9.4](/patchpilot-audit-action/fixes/mysql2-cve-2024-21509-fix/)
- [mysql2 CVE-2024-21508 fix: upgrade to 3.9.4](/patchpilot-audit-action/fixes/mysql2-cve-2024-21508-fix/)
- [nanoid CVE-2026-67213 fix: upgrade to 5.1.6](/patchpilot-audit-action/fixes/nanoid-cve-2026-67213-fix/)
- [nanoid CVE-2026-67214 fix: upgrade to 5.1.16](/patchpilot-audit-action/fixes/nanoid-cve-2026-67214-fix/)
- [nconf CVE-2022-21803 fix: upgrade to 0.11.4](/patchpilot-audit-action/fixes/nconf-cve-2022-21803-fix/)
- [@nestjs/core CVE-2023-26108 fix: upgrade to 9.0.5](/patchpilot-audit-action/fixes/nestjs-core-cve-2023-26108-fix/)
- [multer CVE-2026-88932 fix: upgrade to 2.4.0](/patchpilot-audit-action/fixes/multer-cve-2026-88932-fix/)
- [@nestjs/core CVE-2026-35515 fix: upgrade to 11.1.18](/patchpilot-audit-action/fixes/nestjs-core-cve-2026-35515-fix/)
- [multer CVE-2026-82333 fix: upgrade to 2.3.0](/patchpilot-audit-action/fixes/multer-cve-2026-82333-fix/)
- [netmask CVE-2021-28918 fix: upgrade to 1.1.0](/patchpilot-audit-action/fixes/netmask-cve-2021-28918-fix/)
- [multer CVE-2026-5079 fix: upgrade to 3.0.0-alpha.2](/patchpilot-audit-action/fixes/multer-cve-2026-5079-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
