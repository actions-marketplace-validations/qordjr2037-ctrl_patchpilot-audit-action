---
sitemap: false
noindex: true
title: "helmet-csp GHSA-c3m8-x3cg-qm2c fix: upgrade to 2.9.1"
description: "Configuration Override in helmet-csp. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/helmet-csp-ghsa-c3m8-x3cg-qm2c-fix/
---
{% raw %}
# helmet-csp GHSA-c3m8-x3cg-qm2c fix: upgrade to 2.9.1

Configuration Override in helmet-csp. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-c3m8-x3cg-qm2c is

Configuration Override in helmet-csp.

Versions of helmet-csp before to 2.9.1 are vulnerable to a Configuration Override affecting the application's Content Security Policy (CSP). The package's browser sniffing for Firefox deletes the default-src CSP policy, which is the fallback policy. This allows an attacker to remove an application's default CSP, possibly rendering the application vulnerable to Cross-Site Scripting.

Upgrade to version 2.9.1 or later. Setting the browserSniff configuration to false in vulnerable versions also mitigates the issue.

Source: GitHub Advisory Database GHSA-c3m8-x3cg-qm2c, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 1.2.2 up to (not including) 2.9.1 are affected; 2.9.1 fixes it.

## How to fix it with npm

- If helmet-csp is a direct dependency: npm install helmet-csp@2.9.1
- See every copy in your tree: npm ls helmet-csp
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "helmet-csp": "2.9.1" }, then run npm install.
- Run npm audit again; GHSA-c3m8-x3cg-qm2c should no longer be listed.

## Will the upgrade break my code?

For the 1.x line the fix is in a new major version (2.9.1), so APIs may have changed. Read the helmet-csp changelog between your version and the fixed one before merging, and expect code changes.

## References

- <https://github.com/helmetjs/csp/commit/67a69baafa8198a154f0505a0cf0875f76f6186a>
- <https://github.com/helmetjs/csp>
- <https://snyk.io/vuln/SNYK-JS-HELMETCSP-469436>
- <https://www.npmjs.com/advisories/1176>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=helmet-csp-ghsa-c3m8-x3cg-qm2c-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [helmet-csp GHSA-c3m8-x3cg-qm2c fix: upgrade to 2.9.1](https://4eok.185.8.106.224.sslip.io/g/o108-helmet-csp-ghsa-c3m8-x3cg-qm2c-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [highlight.js GHSA-7wwv-vh3v-89cq fix: upgrade to 10.4.1](/patchpilot-audit-action/fixes/highlight-js-ghsa-7wwv-vh3v-89cq-fix/)
- [hawk CVE-2022-29167 fix: upgrade to 9.0.1](/patchpilot-audit-action/fixes/hawk-cve-2022-29167-fix/)
- [hosted-git-info CVE-2021-23362 fix: upgrade to 3.0.8](/patchpilot-audit-action/fixes/hosted-git-info-cve-2021-23362-fix/)
- [hawk CVE-2016-2515 fix: upgrade to 4.1.1](/patchpilot-audit-action/fixes/hawk-cve-2016-2515-fix/)
- [http-proxy CVE-2017-16014 fix: upgrade to 0.7.0](/patchpilot-audit-action/fixes/http-proxy-cve-2017-16014-fix/)
- [@hapi/hoek CVE-2020-36604 fix: upgrade to 9.0.3](/patchpilot-audit-action/fixes/hapi-hoek-cve-2020-36604-fix/)
- [http-proxy GHSA-6x33-pw7p-hmpq fix: upgrade to 1.18.1](/patchpilot-audit-action/fixes/http-proxy-ghsa-6x33-pw7p-hmpq-fix/)
- [@hapi/hapi GHSA-23vw-mhv5-grv5 fix: upgrade to 19.1.1](/patchpilot-audit-action/fixes/hapi-hapi-ghsa-23vw-mhv5-grv5-fix/)
- [http-proxy-middleware CVE-2024-21536 fix: upgrade to 3.0.3](/patchpilot-audit-action/fixes/http-proxy-middleware-cve-2024-21536-fix/)
- [hapi CVE-2015-9243 fix: upgrade to 11.1.4](/patchpilot-audit-action/fixes/hapi-cve-2015-9243-fix/)
- [http-proxy-middleware CVE-2026-140102 fix: upgrade to 4.2.2](/patchpilot-audit-action/fixes/http-proxy-middleware-cve-2026-140102-fix/)
- [hapi CVE-2014-4671 fix: upgrade to 6.1.0](/patchpilot-audit-action/fixes/hapi-cve-2014-4671-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
