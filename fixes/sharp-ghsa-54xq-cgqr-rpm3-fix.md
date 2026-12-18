---
sitemap: false
noindex: true
title: "sharp GHSA-54xq-cgqr-rpm3 fix: upgrade to 0.32.6"
description: "sharp vulnerability in libwebp dependency CVE-2023-4863. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a…"
permalink: /fixes/sharp-ghsa-54xq-cgqr-rpm3-fix/
---
{% raw %}
# sharp GHSA-54xq-cgqr-rpm3 fix: upgrade to 0.32.6

sharp vulnerability in libwebp dependency CVE-2023-4863. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a…

## What GHSA-54xq-cgqr-rpm3 is

sharp vulnerability in libwebp dependency CVE-2023-4863.

sharp uses libwebp to decode WebP images and versions prior to the latest 0.32.6 are vulnerable to the high severity https://github.com/advisories/GHSA-j7hp-h8jx-5ppr.

Almost anyone processing untrusted input with versions of sharp prior to 0.32.6.

Source: GitHub Advisory Database GHSA-54xq-cgqr-rpm3, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 0.32.6 are affected; 0.32.6 fixes it.

## How to fix it with npm

- If sharp is a direct dependency: npm install sharp@0.32.6
- See every copy in your tree: npm ls sharp
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "sharp": "0.32.6" }, then run npm install.
- Run npm audit again; GHSA-54xq-cgqr-rpm3 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/lovell/sharp/security/advisories/GHSA-54xq-cgqr-rpm3>
- <https://github.com/lovell/sharp/commit/dbce6fab795ca4250bda9b1ef502c1fdb7d4a30c>
- <https://github.com/lovell/sharp>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=sharp-ghsa-54xq-cgqr-rpm3-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [sharp GHSA-54xq-cgqr-rpm3 fix: upgrade to 0.32.6](https://4eok.185.8.106.224.sslip.io/g/o108-sharp-ghsa-54xq-cgqr-rpm3-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [sharp CVE-2026-114113 fix: upgrade to 0.35.0](/patchpilot-audit-action/fixes/sharp-cve-2026-114113-fix/)
- [sharp CVE-2022-29256 fix: upgrade to 0.30.5](/patchpilot-audit-action/fixes/sharp-cve-2022-29256-fix/)
- [shell-quote CVE-2021-42740 fix: upgrade to 1.7.3](/patchpilot-audit-action/fixes/shell-quote-cve-2021-42740-fix/)
- [shell-quote CVE-2026-13311 fix: upgrade to 1.9.0](/patchpilot-audit-action/fixes/shell-quote-cve-2026-13311-fix/)
- [shelljs CVE-2022-0144 fix: upgrade to 0.8.5](/patchpilot-audit-action/fixes/shelljs-cve-2022-0144-fix/)
- [sha.js CVE-2025-9288 fix: upgrade to 2.4.12](/patchpilot-audit-action/fixes/sha-js-cve-2025-9288-fix/)
- [shelljs GHSA-64g7-mvw6-v9qj fix: upgrade to 0.8.5](/patchpilot-audit-action/fixes/shelljs-ghsa-64g7-mvw6-v9qj-fix/)
- [set-value CVE-2021-23440 fix: upgrade to 4.0.1](/patchpilot-audit-action/fixes/set-value-cve-2021-23440-fix/)
- [showdown GHSA-h6mq-3cj6-h738 fix: upgrade to 1.9.1](/patchpilot-audit-action/fixes/showdown-ghsa-h6mq-3cj6-h738-fix/)
- [set-value CVE-2019-10747 fix: upgrade to 3.0.1](/patchpilot-audit-action/fixes/set-value-cve-2019-10747-fix/)
- [simple-git CVE-2022-24066 fix: upgrade to 3.5.0](/patchpilot-audit-action/fixes/simple-git-cve-2022-24066-fix/)
- [serve-static CVE-2024-43800 fix: upgrade to 2.1.0](/patchpilot-audit-action/fixes/serve-static-cve-2024-43800-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
