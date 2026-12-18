---
sitemap: false
noindex: true
title: "astro GHSA-26w7-cxv4-gfx2 fix: upgrade to 7.2.8"
description: "Astro: Remote code execution through AVIF image optimization. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a…"
permalink: /fixes/astro-ghsa-26w7-cxv4-gfx2-fix/
---
{% raw %}
# astro GHSA-26w7-cxv4-gfx2 fix: upgrade to 7.2.8

Astro: Remote code execution through AVIF image optimization. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a…

## What GHSA-26w7-cxv4-gfx2 is

Astro: Remote code execution through AVIF image optimization.

Source: GitHub Advisory Database GHSA-26w7-cxv4-gfx2, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 7.2.8 are affected; 7.2.8 fixes it.

## How to fix it with npm

- If astro is a direct dependency: npm install astro@7.2.8
- See every copy in your tree: npm ls astro
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "astro": "7.2.8" }, then run npm install.
- Run npm audit again; GHSA-26w7-cxv4-gfx2 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 7, reaching 7.2.8 is a major upgrade and may need code changes.

## References

- <https://github.com/strukturag/libheif/security/advisories/GHSA-g89c-p67h-r497>
- <https://github.com/withastro/astro/security/advisories/GHSA-26w7-cxv4-gfx2>
- <https://github.com/withastro/astro/commit/ecb4082131490b4fe9a56aa44fda84b54ef8967b>
- <https://github.com/withastro/astro>
- <https://github.com/withastro/astro/releases/tag/astro@7.2.8>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=astro-ghsa-26w7-cxv4-gfx2-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [astro GHSA-26w7-cxv4-gfx2 fix: upgrade to 7.2.8](https://4eok.185.8.106.224.sslip.io/g/o108-astro-ghsa-26w7-cxv4-gfx2-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [astro CVE-2026-84376 fix: upgrade to 7.2.4](/patchpilot-audit-action/fixes/astro-cve-2026-84376-fix/)
- [astro CVE-2026-73423 fix: upgrade to 7.0.6](/patchpilot-audit-action/fixes/astro-cve-2026-73423-fix/)
- [astro CVE-2026-73422 fix: upgrade to 7.1.0](/patchpilot-audit-action/fixes/astro-cve-2026-73422-fix/)
- [astro CVE-2026-59729 fix: upgrade to 7.0.6](/patchpilot-audit-action/fixes/astro-cve-2026-59729-fix/)
- [astro CVE-2026-59727 fix: upgrade to 7.0.4](/patchpilot-audit-action/fixes/astro-cve-2026-59727-fix/)
- [astro CVE-2026-54299 fix: upgrade to 6.4.6](/patchpilot-audit-action/fixes/astro-cve-2026-54299-fix/)
- [@auth/core CVE-2026-73420 fix: upgrade to 0.41.3](/patchpilot-audit-action/fixes/auth-core-cve-2026-73420-fix/)
- [axios CVE-2019-10742 fix: upgrade to 0.18.1](/patchpilot-audit-action/fixes/axios-cve-2019-10742-fix/)
- [axios CVE-2020-28168 fix: upgrade to 0.21.1](/patchpilot-audit-action/fixes/axios-cve-2020-28168-fix/)
- [axios CVE-2025-58754 fix: upgrade to 1.12.0](/patchpilot-audit-action/fixes/axios-cve-2025-58754-fix/)
- [axios CVE-2025-62718 fix: upgrade to 1.15.0](/patchpilot-audit-action/fixes/axios-cve-2025-62718-fix/)
- [axios CVE-2026-101898 fix: upgrade to 1.20.0](/patchpilot-audit-action/fixes/axios-cve-2026-101898-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
