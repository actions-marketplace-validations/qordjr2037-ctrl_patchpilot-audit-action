---
sitemap: false
noindex: true
title: "unzip-stream GHSA-6jrj-vc65-c983 fix: upgrade to 0.3.2"
description: "unzip-stream allows Arbitrary File Write via artifact extraction. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is…"
permalink: /fixes/unzip-stream-ghsa-6jrj-vc65-c983-fix/
---
{% raw %}
# unzip-stream GHSA-6jrj-vc65-c983 fix: upgrade to 0.3.2

unzip-stream allows Arbitrary File Write via artifact extraction. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is…

## What GHSA-6jrj-vc65-c983 is

unzip-stream allows Arbitrary File Write via artifact extraction.

When using the Extract() method of unzip-stream, malicious zip files were able to write to paths they shouldn't be allowed to.

Fixed in 0.3.2

Source: GitHub Advisory Database GHSA-6jrj-vc65-c983, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 0.3.2 are affected; 0.3.2 fixes it.

## How to fix it with npm

- If unzip-stream is a direct dependency: npm install unzip-stream@0.3.2
- See every copy in your tree: npm ls unzip-stream
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "unzip-stream": "0.3.2" }, then run npm install.
- Run npm audit again; GHSA-6jrj-vc65-c983 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/mhr3/unzip-stream/security/advisories/GHSA-6jrj-vc65-c983>
- <https://github.com/mhr3/unzip-stream/commit/ab67989719abb4dcc774d02de266151905b8d45a>
- <https://github.com/mhr3/unzip-stream>
- <https://github.com/mhr3/unzip-stream/compare/v0.3.1...v0.3.2>
- <https://snyk.io/research/zip-slip-vulnerability>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=unzip-stream-ghsa-6jrj-vc65-c983-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [unzip-stream GHSA-6jrj-vc65-c983 fix: upgrade to 0.3.2](https://4eok.185.8.106.224.sslip.io/g/o108-unzip-stream-ghsa-6jrj-vc65-c983-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [unzipper CVE-2018-1002203 fix: upgrade to 0.8.13](/patchpilot-audit-action/fixes/unzipper-cve-2018-1002203-fix/)
- [undici CVE-2026-9675 fix: upgrade to 8.5.0](/patchpilot-audit-action/fixes/undici-cve-2026-9675-fix/)
- [unzipper CVE-2026-59972 fix: upgrade to 0.12.5](/patchpilot-audit-action/fixes/unzipper-cve-2026-59972-fix/)
- [undici CVE-2026-87029 fix: upgrade to 8.12.2](/patchpilot-audit-action/fixes/undici-cve-2026-87029-fix/)
- [vite CVE-2023-34092 fix: upgrade to 4.3.9](/patchpilot-audit-action/fixes/vite-cve-2023-34092-fix/)
- [undici CVE-2026-85024 fix: upgrade to 8.10.2](/patchpilot-audit-action/fixes/undici-cve-2026-85024-fix/)
- [vite CVE-2023-49293 fix: upgrade to 5.0.5](/patchpilot-audit-action/fixes/vite-cve-2023-49293-fix/)
- [undici CVE-2026-85008 fix: upgrade to 8.10.2](/patchpilot-audit-action/fixes/undici-cve-2026-85008-fix/)
- [vite CVE-2024-23331 fix: upgrade to 5.0.12](/patchpilot-audit-action/fixes/vite-cve-2024-23331-fix/)
- [undici CVE-2026-84947 fix: upgrade to 8.10.2](/patchpilot-audit-action/fixes/undici-cve-2026-84947-fix/)
- [vite CVE-2024-31207 fix: upgrade to 5.2.6](/patchpilot-audit-action/fixes/vite-cve-2024-31207-fix/)
- [undici CVE-2026-84933 fix: upgrade to 8.10.2](/patchpilot-audit-action/fixes/undici-cve-2026-84933-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
