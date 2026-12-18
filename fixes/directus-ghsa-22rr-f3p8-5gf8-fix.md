---
sitemap: false
noindex: true
title: "directus GHSA-22rr-f3p8-5gf8 fix: upgrade to 10.6.0"
description: "Directus affected by VM2 sandbox escape vulnerability. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking…"
permalink: /fixes/directus-ghsa-22rr-f3p8-5gf8-fix/
---
{% raw %}
# directus GHSA-22rr-f3p8-5gf8 fix: upgrade to 10.6.0

Directus affected by VM2 sandbox escape vulnerability. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking…

## What GHSA-22rr-f3p8-5gf8 is

Directus affected by VM2 sandbox escape vulnerability.

Source: GitHub Advisory Database GHSA-22rr-f3p8-5gf8, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 10.6.0 are affected; 10.6.0 fixes it.

## How to fix it with npm

- If directus is a direct dependency: npm install directus@10.6.0
- See every copy in your tree: npm ls directus
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "directus": "10.6.0" }, then run npm install.
- Run npm audit again; GHSA-22rr-f3p8-5gf8 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 10, reaching 10.6.0 is a major upgrade and may need code changes.

## References

- <https://github.com/directus/directus/security/advisories/GHSA-22rr-f3p8-5gf8>
- <https://github.com/patriksimek/vm2/security/advisories/GHSA-cchq-frgv-rjh5>
- <https://github.com/directus/directus/pull/19332>
- <https://github.com/directus/directus/commit/284156426fa94f688e8d65a7a4f34f9e6705f058>
- <https://github.com/directus/directus>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=directus-ghsa-22rr-f3p8-5gf8-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [directus GHSA-22rr-f3p8-5gf8 fix: upgrade to 10.6.0](https://4eok.185.8.106.224.sslip.io/g/o108-directus-ghsa-22rr-f3p8-5gf8-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [directus CVE-2026-61836 fix: upgrade to 12.0.0](/patchpilot-audit-action/fixes/directus-cve-2026-61836-fix/)
- [directus GHSA-6q22-g298-grjh fix: upgrade to 11.17.0](/patchpilot-audit-action/fixes/directus-ghsa-6q22-g298-grjh-fix/)
- [directus CVE-2026-61835 fix: upgrade to 12.0.0](/patchpilot-audit-action/fixes/directus-cve-2026-61835-fix/)
- [directus CVE-2026-39942 fix: upgrade to 11.17.0](/patchpilot-audit-action/fixes/directus-cve-2026-39942-fix/)
- [directus CVE-2026-35442 fix: upgrade to 11.17.0](/patchpilot-audit-action/fixes/directus-cve-2026-35442-fix/)
- [directus CVE-2026-35410 fix: upgrade to 11.16.1](/patchpilot-audit-action/fixes/directus-cve-2026-35410-fix/)
- [@directus/storage-driver-s3 CVE-2025-30225 fix: upgrade to 12.0.1](/patchpilot-audit-action/fixes/directus-storage-driver-s3-cve-2025-30225-fix/)
- [dompurify CVE-2019-16728 fix: upgrade to 2.0.3](/patchpilot-audit-action/fixes/dompurify-cve-2019-16728-fix/)
- [dompurify CVE-2020-26870 fix: upgrade to 2.0.17](/patchpilot-audit-action/fixes/dompurify-cve-2020-26870-fix/)
- [dompurify CVE-2024-47875 fix: upgrade to 3.1.3](/patchpilot-audit-action/fixes/dompurify-cve-2024-47875-fix/)
- [dompurify CVE-2026-109345 fix: upgrade to 3.4.16](/patchpilot-audit-action/fixes/dompurify-cve-2026-109345-fix/)
- [directus CVE-2026-35408 fix: upgrade to 11.17.0](/patchpilot-audit-action/fixes/directus-cve-2026-35408-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
