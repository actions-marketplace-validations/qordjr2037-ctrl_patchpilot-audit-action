---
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
{% endraw %}
