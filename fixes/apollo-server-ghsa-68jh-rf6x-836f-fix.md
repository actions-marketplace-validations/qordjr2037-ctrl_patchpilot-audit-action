---
sitemap: false
noindex: true
title: "@apollo/server GHSA-68jh-rf6x-836f fix: upgrade to 4.7.4"
description: "@apollo/server vulnerable to unsafe application of Content Security Policy via reused nonces. Affected versions, the fixed version, the npm commands to…"
permalink: /fixes/apollo-server-ghsa-68jh-rf6x-836f-fix/
---
{% raw %}
# @apollo/server GHSA-68jh-rf6x-836f fix: upgrade to 4.7.4

@apollo/server vulnerable to unsafe application of Content Security Policy via reused nonces. Affected versions, the fixed version, the npm commands to…

## What GHSA-68jh-rf6x-836f is

@apollo/server vulnerable to unsafe application of Content Security Policy via reused nonces.

Prior to version 4.7.1, there was no CSP implemented at all. However, the initial CSP implementation (4.7.1+) reused nonces. While this sufficiently resolved the issue w.r.t. scripts not running in Safari, it did not implement CSP in a safe or conventional way.

Source: GitHub Advisory Database GHSA-68jh-rf6x-836f, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 4.7.1 up to (not including) 4.7.4 are affected; 4.7.4 fixes it.

## How to fix it with npm

- If @apollo/server is a direct dependency: npm install @apollo/server@4.7.4
- See every copy in your tree: npm ls @apollo/server
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "@apollo/server": "4.7.4" }, then run npm install.
- Run npm audit again; GHSA-68jh-rf6x-836f should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/apollographql/apollo-server/security/advisories/GHSA-68jh-rf6x-836f>
- <https://github.com/apollographql/apollo-server/commit/0adaf80d1ee51d8c7e5fd863c04478536d15eb8c>
- <https://github.com/apollographql/apollo-server>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=apollo-server-ghsa-68jh-rf6x-836f-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [@apollo/server GHSA-68jh-rf6x-836f fix: upgrade to 4.7.4](https://4eok.185.8.106.224.sslip.io/g/o108-apollo-server-ghsa-68jh-rf6x-836f-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [apollo-server GHSA-2p3c-p3qw-69r4 fix: upgrade to 2.25.4](/patchpilot-audit-action/fixes/apollo-server-ghsa-2p3c-p3qw-69r4-fix/)
- [@apollo/server GHSA-9q82-xgwf-vj6h fix: upgrade to 5.5.0](/patchpilot-audit-action/fixes/apollo-server-ghsa-9q82-xgwf-vj6h-fix/)
- [@apollo/server GHSA-j5g3-5c8r-7qfx fix: upgrade to 4.9.3](/patchpilot-audit-action/fixes/apollo-server-ghsa-j5g3-5c8r-7qfx-fix/)
- [apollo-server-core GHSA-8r69-3cvp-wxc3 fix: upgrade to 3.11.0](/patchpilot-audit-action/fixes/apollo-server-core-ghsa-8r69-3cvp-wxc3-fix/)
- [astro CVE-2024-56140 fix: upgrade to 4.16.17](/patchpilot-audit-action/fixes/astro-cve-2024-56140-fix/)
- [ansi-regex CVE-2021-3807 fix: upgrade to 6.0.1](/patchpilot-audit-action/fixes/ansi-regex-cve-2021-3807-fix/)
- [astro CVE-2024-56159 fix: upgrade to 5.0.8](/patchpilot-audit-action/fixes/astro-cve-2024-56159-fix/)
- [angular GHSA-5cp4-xmrw-59wf fix: upgrade to 1.8.0](/patchpilot-audit-action/fixes/angular-ghsa-5cp4-xmrw-59wf-fix/)
- [astro CVE-2025-54793 fix: upgrade to 5.12.8](/patchpilot-audit-action/fixes/astro-cve-2025-54793-fix/)
- [angular CVE-2019-10768 fix: upgrade to 1.7.9](/patchpilot-audit-action/fixes/angular-cve-2019-10768-fix/)
- [astro CVE-2025-61925 fix: upgrade to 5.14.3](/patchpilot-audit-action/fixes/astro-cve-2025-61925-fix/)
- [@angular/core CVE-2026-88057 fix: upgrade to 22.1.0](/patchpilot-audit-action/fixes/angular-core-cve-2026-88057-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
