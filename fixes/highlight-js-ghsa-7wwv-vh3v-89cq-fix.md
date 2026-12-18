---
sitemap: false
noindex: true
title: "highlight.js GHSA-7wwv-vh3v-89cq fix: upgrade to 10.4.1"
description: "ReDOS vulnerabities: multiple grammars. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/highlight-js-ghsa-7wwv-vh3v-89cq-fix/
---
{% raw %}
# highlight.js GHSA-7wwv-vh3v-89cq fix: upgrade to 10.4.1

ReDOS vulnerabities: multiple grammars. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-7wwv-vh3v-89cq is

ReDOS vulnerabities: multiple grammars.

oswasp:

> The Regular expression Denial of Service (ReDoS) is a Denial of Service attack, that exploits the fact that most Regular Expression implementations may reach extreme situations that cause them to work very slowly (exponentially related to input size). An attacker can then cause a program using a Regular Expression to enter these extreme situations and then hang for a very long time.

Source: GitHub Advisory Database GHSA-7wwv-vh3v-89cq, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 9.0.0 up to (not including) 10.4.1 are affected; 10.4.1 fixes it.

## How to fix it with npm

- If highlight.js is a direct dependency: npm install highlight.js@10.4.1
- See every copy in your tree: npm ls highlight.js
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "highlight.js": "10.4.1" }, then run npm install.
- Run npm audit again; GHSA-7wwv-vh3v-89cq should no longer be listed.

## Will the upgrade break my code?

For the 9.x line the fix is in a new major version (10.4.1), so APIs may have changed. Read the highlight.js changelog between your version and the fixed one before merging, and expect code changes.

## References

- <https://github.com/highlightjs/highlight.js/security/advisories/GHSA-7wwv-vh3v-89cq>
- <https://github.com/highlightjs/highlight.js/commit/373b9d862401162e832ce77305e49b859e110f9c>
- <https://www.npmjs.com/package/@highlightjs/cdn-assets>
- <https://www.npmjs.com/package/highlight.js>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=highlight-js-ghsa-7wwv-vh3v-89cq-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [highlight.js GHSA-7wwv-vh3v-89cq fix: upgrade to 10.4.1](https://4eok.185.8.106.224.sslip.io/g/o108-highlight-js-ghsa-7wwv-vh3v-89cq-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [hosted-git-info CVE-2021-23362 fix: upgrade to 3.0.8](/patchpilot-audit-action/fixes/hosted-git-info-cve-2021-23362-fix/)
- [helmet-csp GHSA-c3m8-x3cg-qm2c fix: upgrade to 2.9.1](/patchpilot-audit-action/fixes/helmet-csp-ghsa-c3m8-x3cg-qm2c-fix/)
- [http-proxy CVE-2017-16014 fix: upgrade to 0.7.0](/patchpilot-audit-action/fixes/http-proxy-cve-2017-16014-fix/)
- [hawk CVE-2022-29167 fix: upgrade to 9.0.1](/patchpilot-audit-action/fixes/hawk-cve-2022-29167-fix/)
- [http-proxy GHSA-6x33-pw7p-hmpq fix: upgrade to 1.18.1](/patchpilot-audit-action/fixes/http-proxy-ghsa-6x33-pw7p-hmpq-fix/)
- [hawk CVE-2016-2515 fix: upgrade to 4.1.1](/patchpilot-audit-action/fixes/hawk-cve-2016-2515-fix/)
- [http-proxy-middleware CVE-2024-21536 fix: upgrade to 3.0.3](/patchpilot-audit-action/fixes/http-proxy-middleware-cve-2024-21536-fix/)
- [@hapi/hoek CVE-2020-36604 fix: upgrade to 9.0.3](/patchpilot-audit-action/fixes/hapi-hoek-cve-2020-36604-fix/)
- [http-proxy-middleware CVE-2026-140102 fix: upgrade to 4.2.2](/patchpilot-audit-action/fixes/http-proxy-middleware-cve-2026-140102-fix/)
- [@hapi/hapi GHSA-23vw-mhv5-grv5 fix: upgrade to 19.1.1](/patchpilot-audit-action/fixes/hapi-hapi-ghsa-23vw-mhv5-grv5-fix/)
- [http-proxy-middleware CVE-2026-55602 fix: upgrade to 4.1.0](/patchpilot-audit-action/fixes/http-proxy-middleware-cve-2026-55602-fix/)
- [hapi CVE-2015-9243 fix: upgrade to 11.1.4](/patchpilot-audit-action/fixes/hapi-cve-2015-9243-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
