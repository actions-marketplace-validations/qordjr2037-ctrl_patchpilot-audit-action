---
sitemap: false
noindex: true
title: "angular GHSA-5cp4-xmrw-59wf fix: upgrade to 1.8.0"
description: "XSS via JQLite DOM manipulation functions in AngularJS. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking…"
permalink: /fixes/angular-ghsa-5cp4-xmrw-59wf-fix/
---
{% raw %}
# angular GHSA-5cp4-xmrw-59wf fix: upgrade to 1.8.0

XSS via JQLite DOM manipulation functions in AngularJS. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking…

## What GHSA-5cp4-xmrw-59wf is

XSS via JQLite DOM manipulation functions in AngularJS.

Source: GitHub Advisory Database GHSA-5cp4-xmrw-59wf, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 1.8.0 are affected; 1.8.0 fixes it.

## How to fix it with npm

- If angular is a direct dependency: npm install angular@1.8.0
- See every copy in your tree: npm ls angular
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "angular": "1.8.0" }, then run npm install.
- Run npm audit again; GHSA-5cp4-xmrw-59wf should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 1, reaching 1.8.0 is a major upgrade and may need code changes.

## References

- <https://github.com/google/security-research/security/advisories/GHSA-5cp4-xmrw-59wf>
- <https://github.com/jquery/jquery/security/advisories/GHSA-gxr4-xjj5-5px2>
- <https://github.com/jquery/jquery/security/advisories/GHSA-jpcq-cgw6-v4j6>
- <https://blog.jquery.com/2020/04/10/jquery-3-5-0-released>
- <https://github.com/advisories/GHSA-mhp6-pxh8-r675>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=angular-ghsa-5cp4-xmrw-59wf-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [angular GHSA-5cp4-xmrw-59wf fix: upgrade to 1.8.0](https://4eok.185.8.106.224.sslip.io/g/o108-angular-ghsa-5cp4-xmrw-59wf-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [angular CVE-2019-10768 fix: upgrade to 1.7.9](/patchpilot-audit-action/fixes/angular-cve-2019-10768-fix/)
- [ansi-regex CVE-2021-3807 fix: upgrade to 6.0.1](/patchpilot-audit-action/fixes/ansi-regex-cve-2021-3807-fix/)
- [apollo-server-core GHSA-8r69-3cvp-wxc3 fix: upgrade to 3.11.0](/patchpilot-audit-action/fixes/apollo-server-core-ghsa-8r69-3cvp-wxc3-fix/)
- [@angular/core CVE-2026-88057 fix: upgrade to 22.1.0](/patchpilot-audit-action/fixes/angular-core-cve-2026-88057-fix/)
- [apollo-server GHSA-2p3c-p3qw-69r4 fix: upgrade to 2.25.4](/patchpilot-audit-action/fixes/apollo-server-ghsa-2p3c-p3qw-69r4-fix/)
- [@angular/core CVE-2026-52725 fix: upgrade to 22.0.0-rc.2](/patchpilot-audit-action/fixes/angular-core-cve-2026-52725-fix/)
- [@apollo/server GHSA-68jh-rf6x-836f fix: upgrade to 4.7.4](/patchpilot-audit-action/fixes/apollo-server-ghsa-68jh-rf6x-836f-fix/)
- [@angular/core CVE-2026-50557 fix: upgrade to 22.0.0-rc.2](/patchpilot-audit-action/fixes/angular-core-cve-2026-50557-fix/)
- [@apollo/server GHSA-9q82-xgwf-vj6h fix: upgrade to 5.5.0](/patchpilot-audit-action/fixes/apollo-server-ghsa-9q82-xgwf-vj6h-fix/)
- [@angular/core CVE-2026-32635 fix: upgrade to 22.0.0-next.3](/patchpilot-audit-action/fixes/angular-core-cve-2026-32635-fix/)
- [@apollo/server GHSA-j5g3-5c8r-7qfx fix: upgrade to 4.9.3](/patchpilot-audit-action/fixes/apollo-server-ghsa-j5g3-5c8r-7qfx-fix/)
- [@angular/core CVE-2021-4231 fix: upgrade to 11.1.0-next.3](/patchpilot-audit-action/fixes/angular-core-cve-2021-4231-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
