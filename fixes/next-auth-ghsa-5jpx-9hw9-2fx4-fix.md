---
sitemap: false
noindex: true
title: "next-auth GHSA-5jpx-9hw9-2fx4 fix: upgrade to 5.0.0-beta.30"
description: "NextAuthjs Email misdelivery Vulnerability. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major…"
permalink: /fixes/next-auth-ghsa-5jpx-9hw9-2fx4-fix/
---
{% raw %}
# next-auth GHSA-5jpx-9hw9-2fx4 fix: upgrade to 5.0.0-beta.30

NextAuthjs Email misdelivery Vulnerability. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major…

## What GHSA-5jpx-9hw9-2fx4 is

NextAuthjs Email misdelivery Vulnerability.

Source: GitHub Advisory Database GHSA-5jpx-9hw9-2fx4, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 4.24.12 are affected; 4.24.12 fixes it.

Versions from 5.0.0-beta.0 up to (not including) 5.0.0-beta.30 are affected; 5.0.0-beta.30 fixes it.

## How to fix it with npm

- If next-auth is a direct dependency: npm install next-auth@5.0.0-beta.30 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls next-auth
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "next-auth": "5.0.0-beta.30" }, then run npm install.
- Run npm audit again; GHSA-5jpx-9hw9-2fx4 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 4, reaching 4.24.12 is a major upgrade and may need code changes.

## References

- <https://github.com/nextauthjs/next-auth/security/advisories/GHSA-5jpx-9hw9-2fx4>
- <https://github.com/nextauthjs/next-auth/commit/82efcf81f218aae43683f8dd2f7c260ef69b3ece>
- <https://github.com/nextauthjs/next-auth/commit/8f3b2c7af0fe08973a12f616517c3ec85a5cd172>
- <https://github.com/nextauthjs/next-auth>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=next-auth-ghsa-5jpx-9hw9-2fx4-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [next-auth GHSA-5jpx-9hw9-2fx4 fix: upgrade to 5.0.0-beta.30](https://4eok.185.8.106.224.sslip.io/g/o108-next-auth-ghsa-5jpx-9hw9-2fx4-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [next-auth CVE-2026-73421 fix: upgrade to 5.0.0-beta.32](/patchpilot-audit-action/fixes/next-auth-cve-2026-73421-fix/)
- [next-auth CVE-2023-27490 fix: upgrade to 4.20.1](/patchpilot-audit-action/fixes/next-auth-cve-2023-27490-fix/)
- [next-auth CVE-2022-31093 fix: upgrade to 4.5.0](/patchpilot-audit-action/fixes/next-auth-cve-2022-31093-fix/)
- [next-auth CVE-2022-24858 fix: upgrade to 4.3.2](/patchpilot-audit-action/fixes/next-auth-cve-2022-24858-fix/)
- [next CVE-2020-5284 fix: upgrade to 9.3.2](/patchpilot-audit-action/fixes/next-cve-2020-5284-fix/)
- [next CVE-2021-39178 fix: upgrade to 11.1.1](/patchpilot-audit-action/fixes/next-cve-2021-39178-fix/)
- [next CVE-2021-43803 fix: upgrade to 12.0.5](/patchpilot-audit-action/fixes/next-cve-2021-43803-fix/)
- [next CVE-2022-23646 fix: upgrade to 12.1.0](/patchpilot-audit-action/fixes/next-cve-2022-23646-fix/)
- [next CVE-2023-46298 fix: upgrade to 13.4.20-canary.13](/patchpilot-audit-action/fixes/next-cve-2023-46298-fix/)
- [netmask CVE-2021-28918 fix: upgrade to 1.1.0](/patchpilot-audit-action/fixes/netmask-cve-2021-28918-fix/)
- [next CVE-2024-34350 fix: upgrade to 13.5.1](/patchpilot-audit-action/fixes/next-cve-2024-34350-fix/)
- [@nestjs/core CVE-2026-35515 fix: upgrade to 11.1.18](/patchpilot-audit-action/fixes/nestjs-core-cve-2026-35515-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
