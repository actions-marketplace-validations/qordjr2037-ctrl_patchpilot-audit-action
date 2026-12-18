---
sitemap: false
noindex: true
title: "serialize-javascript GHSA-5c6j-r48x-rmvq fix: upgrade to 7.0.3"
description: "Serialize JavaScript is Vulnerable to RCE via RegExp.flags and Date.prototype.toISOString(). Affected versions, the fixed version, the npm commands to…"
permalink: /fixes/serialize-javascript-ghsa-5c6j-r48x-rmvq-fix/
---
{% raw %}
# serialize-javascript GHSA-5c6j-r48x-rmvq fix: upgrade to 7.0.3

Serialize JavaScript is Vulnerable to RCE via RegExp.flags and Date.prototype.toISOString(). Affected versions, the fixed version, the npm commands to…

## What GHSA-5c6j-r48x-rmvq is

Serialize JavaScript is Vulnerable to RCE via RegExp.flags and Date.prototype.toISOString().

Source: GitHub Advisory Database GHSA-5c6j-r48x-rmvq, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 7.0.3 are affected; 7.0.3 fixes it.

## How to fix it with npm

- If serialize-javascript is a direct dependency: npm install serialize-javascript@7.0.3
- See every copy in your tree: npm ls serialize-javascript
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "serialize-javascript": "7.0.3" }, then run npm install.
- Run npm audit again; GHSA-5c6j-r48x-rmvq should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 7, reaching 7.0.3 is a major upgrade and may need code changes.

## References

- <https://github.com/yahoo/serialize-javascript/security/advisories/GHSA-5c6j-r48x-rmvq>
- <https://nvd.nist.gov/vuln/detail/CVE-2020-7660>
- <https://github.com/yahoo/serialize-javascript/commit/2e609d0a9f4f5b097f0945af88bd45b9c7fb48d9>
- <https://github.com/advisories/GHSA-hxcc-f52p-wc94>
- <https://github.com/yahoo/serialize-javascript>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=serialize-javascript-ghsa-5c6j-r48x-rmvq-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [serialize-javascript GHSA-5c6j-r48x-rmvq fix: upgrade to 7.0.3](https://4eok.185.8.106.224.sslip.io/g/o108-serialize-javascript-ghsa-5c6j-r48x-rmvq-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [serialize-javascript CVE-2026-97711 fix: upgrade to 7.1.2](/patchpilot-audit-action/fixes/serialize-javascript-cve-2026-97711-fix/)
- [serialize-javascript CVE-2024-11831 fix: upgrade to 6.0.2](/patchpilot-audit-action/fixes/serialize-javascript-cve-2024-11831-fix/)
- [serialize-javascript CVE-2020-7660 fix: upgrade to 3.1.0](/patchpilot-audit-action/fixes/serialize-javascript-cve-2020-7660-fix/)
- [serialize-javascript CVE-2019-16769 fix: upgrade to 2.1.1](/patchpilot-audit-action/fixes/serialize-javascript-cve-2019-16769-fix/)
- [serialize-to-js CVE-2019-16772 fix: upgrade to 3.0.1](/patchpilot-audit-action/fixes/serialize-to-js-cve-2019-16772-fix/)
- [serve-static CVE-2015-1164 fix: upgrade to 1.7.2](/patchpilot-audit-action/fixes/serve-static-cve-2015-1164-fix/)
- [serve-static CVE-2024-43800 fix: upgrade to 2.1.0](/patchpilot-audit-action/fixes/serve-static-cve-2024-43800-fix/)
- [set-value CVE-2019-10747 fix: upgrade to 3.0.1](/patchpilot-audit-action/fixes/set-value-cve-2019-10747-fix/)
- [set-value CVE-2021-23440 fix: upgrade to 4.0.1](/patchpilot-audit-action/fixes/set-value-cve-2021-23440-fix/)
- [sequelize GHSA-fw4p-36j9-rrj3 fix: upgrade to 4.44.4](/patchpilot-audit-action/fixes/sequelize-ghsa-fw4p-36j9-rrj3-fix/)
- [sha.js CVE-2025-9288 fix: upgrade to 2.4.12](/patchpilot-audit-action/fixes/sha-js-cve-2025-9288-fix/)
- [sequelize CVE-2026-30951 fix: upgrade to 6.37.8](/patchpilot-audit-action/fixes/sequelize-cve-2026-30951-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
