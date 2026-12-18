---
sitemap: false
noindex: true
title: "typeorm GHSA-9ggv-8w38-r7pm fix: upgrade to 0.3.29"
description: "TypeORM: SQL Injection in UpdateQueryBuilder/SoftDeleteQueryBuilder orderBy (MySQL/MariaDB). Affected versions, the fixed version, the npm commands to…"
permalink: /fixes/typeorm-ghsa-9ggv-8w38-r7pm-fix/
---
{% raw %}
# typeorm GHSA-9ggv-8w38-r7pm fix: upgrade to 0.3.29

TypeORM: SQL Injection in UpdateQueryBuilder/SoftDeleteQueryBuilder orderBy (MySQL/MariaDB). Affected versions, the fixed version, the npm commands to…

## What GHSA-9ggv-8w38-r7pm is

TypeORM: SQL Injection in UpdateQueryBuilder/SoftDeleteQueryBuilder orderBy (MySQL/MariaDB).

Blind SQL injection vulnerability in UpdateQueryBuilder and SoftDeleteQueryBuilder affecting MySQL and MariaDB users.

UpdateQueryBuilder and SoftDeleteQueryBuilder (including their addOrderBy variants) do not validate the order parameter against an allowlist of permitted values (ASC/DESC). The caller-supplied value is stored verbatim and concatenated directly into the generated SQL string without quoting or parameterization. SelectQueryBuilder.orderBy performs this validation correctly; the affected builders do…

Source: GitHub Advisory Database GHSA-9ggv-8w38-r7pm, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 0.1.12 up to (not including) 0.3.29 are affected; 0.3.29 fixes it.

## How to fix it with npm

- If typeorm is a direct dependency: npm install typeorm@0.3.29
- See every copy in your tree: npm ls typeorm
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "typeorm": "0.3.29" }, then run npm install.
- Run npm audit again; GHSA-9ggv-8w38-r7pm should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/typeorm/typeorm/security/advisories/GHSA-9ggv-8w38-r7pm>
- <https://github.com/typeorm/typeorm/commit/1b66c44d0410bdc56a0dcefb46be41867ec0fffc>
- <https://github.com/typeorm/typeorm/commit/93eec630630b219b162ba4e0c072afa851697cff>
- <https://github.com/typeorm/typeorm>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=typeorm-ghsa-9ggv-8w38-r7pm-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [typeorm GHSA-9ggv-8w38-r7pm fix: upgrade to 0.3.29](https://4eok.185.8.106.224.sslip.io/g/o108-typeorm-ghsa-9ggv-8w38-r7pm-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [typeorm CVE-2026-73651 fix: upgrade to 1.1.0](/patchpilot-audit-action/fixes/typeorm-cve-2026-73651-fix/)
- [typeorm CVE-2022-33171 fix: upgrade to 0.3.0](/patchpilot-audit-action/fixes/typeorm-cve-2022-33171-fix/)
- [ua-parser-js CVE-2021-27292 fix: upgrade to 0.7.24](/patchpilot-audit-action/fixes/ua-parser-js-cve-2021-27292-fix/)
- [ua-parser-js CVE-2022-25927 fix: upgrade to 1.0.33](/patchpilot-audit-action/fixes/ua-parser-js-cve-2022-25927-fix/)
- [ua-parser-js CVE-2026-48125 fix: upgrade to 2.0.10](/patchpilot-audit-action/fixes/ua-parser-js-cve-2026-48125-fix/)
- [trim-newlines CVE-2021-33623 fix: upgrade to 4.0.1](/patchpilot-audit-action/fixes/trim-newlines-cve-2021-33623-fix/)
- [uglify-js CVE-2015-8857 fix: upgrade to 2.4.24](/patchpilot-audit-action/fixes/uglify-js-cve-2015-8857-fix/)
- [tough-cookie CVE-2023-26136 fix: upgrade to 4.1.3](/patchpilot-audit-action/fixes/tough-cookie-cve-2023-26136-fix/)
- [uglify-js CVE-2015-8858 fix: upgrade to 2.6.0](/patchpilot-audit-action/fixes/uglify-js-cve-2015-8858-fix/)
- [tough-cookie CVE-2017-15010 fix: upgrade to 2.3.3](/patchpilot-audit-action/fixes/tough-cookie-cve-2017-15010-fix/)
- [undefsafe CVE-2019-10795 fix: upgrade to 2.0.3](/patchpilot-audit-action/fixes/undefsafe-cve-2019-10795-fix/)
- [tmp CVE-2025-54798 fix: upgrade to 0.2.4](/patchpilot-audit-action/fixes/tmp-cve-2025-54798-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
