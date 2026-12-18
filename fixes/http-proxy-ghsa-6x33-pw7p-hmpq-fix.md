---
sitemap: false
noindex: true
title: "http-proxy GHSA-6x33-pw7p-hmpq fix: upgrade to 1.18.1"
description: "Denial of Service in http-proxy. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/http-proxy-ghsa-6x33-pw7p-hmpq-fix/
---
{% raw %}
# http-proxy GHSA-6x33-pw7p-hmpq fix: upgrade to 1.18.1

Denial of Service in http-proxy. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-6x33-pw7p-hmpq is

Denial of Service in http-proxy.

Source: GitHub Advisory Database GHSA-6x33-pw7p-hmpq, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 1.18.1 are affected; 1.18.1 fixes it.

## How to fix it with npm

- If http-proxy is a direct dependency: npm install http-proxy@1.18.1
- See every copy in your tree: npm ls http-proxy
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "http-proxy": "1.18.1" }, then run npm install.
- Run npm audit again; GHSA-6x33-pw7p-hmpq should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 1, reaching 1.18.1 is a major upgrade and may need code changes.

## References

- <https://github.com/http-party/node-http-proxy/pull/1447/commits/4718119ffbe895aecd9be0d6430357d44b4c7fd3>
- <https://github.com/http-party/node-http-proxy/pull/1447/files>
- <https://www.npmjs.com/advisories/1486>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=http-proxy-ghsa-6x33-pw7p-hmpq-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [http-proxy GHSA-6x33-pw7p-hmpq fix: upgrade to 1.18.1](https://4eok.185.8.106.224.sslip.io/g/o108-http-proxy-ghsa-6x33-pw7p-hmpq-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [http-proxy CVE-2017-16014 fix: upgrade to 0.7.0](/patchpilot-audit-action/fixes/http-proxy-cve-2017-16014-fix/)
- [http-proxy-middleware CVE-2024-21536 fix: upgrade to 3.0.3](/patchpilot-audit-action/fixes/http-proxy-middleware-cve-2024-21536-fix/)
- [http-proxy-middleware CVE-2026-140102 fix: upgrade to 4.2.2](/patchpilot-audit-action/fixes/http-proxy-middleware-cve-2026-140102-fix/)
- [hosted-git-info CVE-2021-23362 fix: upgrade to 3.0.8](/patchpilot-audit-action/fixes/hosted-git-info-cve-2021-23362-fix/)
- [http-proxy-middleware CVE-2026-55602 fix: upgrade to 4.1.0](/patchpilot-audit-action/fixes/http-proxy-middleware-cve-2026-55602-fix/)
- [highlight.js GHSA-7wwv-vh3v-89cq fix: upgrade to 10.4.1](/patchpilot-audit-action/fixes/highlight-js-ghsa-7wwv-vh3v-89cq-fix/)
- [http-proxy-middleware CVE-2026-55603 fix: upgrade to 4.1.1](/patchpilot-audit-action/fixes/http-proxy-middleware-cve-2026-55603-fix/)
- [helmet-csp GHSA-c3m8-x3cg-qm2c fix: upgrade to 2.9.1](/patchpilot-audit-action/fixes/helmet-csp-ghsa-c3m8-x3cg-qm2c-fix/)
- [image-size CVE-2025-71329 fix: upgrade to 2.0.3](/patchpilot-audit-action/fixes/image-size-cve-2025-71329-fix/)
- [hawk CVE-2022-29167 fix: upgrade to 9.0.1](/patchpilot-audit-action/fixes/hawk-cve-2022-29167-fix/)
- [immer CVE-2020-28477 fix: upgrade to 8.0.1](/patchpilot-audit-action/fixes/immer-cve-2020-28477-fix/)
- [hawk CVE-2016-2515 fix: upgrade to 4.1.1](/patchpilot-audit-action/fixes/hawk-cve-2016-2515-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
