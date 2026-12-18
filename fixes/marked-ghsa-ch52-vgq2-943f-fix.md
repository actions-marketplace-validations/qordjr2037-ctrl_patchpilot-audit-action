---
sitemap: false
noindex: true
title: "marked GHSA-ch52-vgq2-943f fix: upgrade to 0.7.0"
description: "Regular Expression Denial of Service in marked. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major…"
permalink: /fixes/marked-ghsa-ch52-vgq2-943f-fix/
---
{% raw %}
# marked GHSA-ch52-vgq2-943f fix: upgrade to 0.7.0

Regular Expression Denial of Service in marked. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major…

## What GHSA-ch52-vgq2-943f is

Regular Expression Denial of Service in marked.

Affected versions of marked are vulnerable to Regular Expression Denial of Service (ReDoS). The _label subrule may significantly degrade parsing performance of malformed input.

Upgrade to version 0.7.0 or later.

Source: GitHub Advisory Database GHSA-ch52-vgq2-943f, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 0.4.0 up to (not including) 0.7.0 are affected; 0.7.0 fixes it.

## How to fix it with npm

- If marked is a direct dependency: npm install marked@0.7.0
- See every copy in your tree: npm ls marked
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "marked": "0.7.0" }, then run npm install.
- Run npm audit again; GHSA-ch52-vgq2-943f should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://www.npmjs.com/advisories/1076>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=marked-ghsa-ch52-vgq2-943f-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [marked GHSA-ch52-vgq2-943f fix: upgrade to 0.7.0](https://4eok.185.8.106.224.sslip.io/g/o108-marked-ghsa-ch52-vgq2-943f-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [marked CVE-2026-41680 fix: upgrade to 18.0.2](/patchpilot-audit-action/fixes/marked-cve-2026-41680-fix/)
- [marked CVE-2022-21681 fix: upgrade to 4.0.10](/patchpilot-audit-action/fixes/marked-cve-2022-21681-fix/)
- [marked CVE-2021-21306 fix: upgrade to 2.0.0](/patchpilot-audit-action/fixes/marked-cve-2021-21306-fix/)
- [marked CVE-2017-1000427 fix: upgrade to 0.3.7](/patchpilot-audit-action/fixes/marked-cve-2017-1000427-fix/)
- [marked CVE-2015-8854 fix: upgrade to 0.3.4](/patchpilot-audit-action/fixes/marked-cve-2015-8854-fix/)
- [marked CVE-2015-1370 fix: upgrade to 0.3.3](/patchpilot-audit-action/fixes/marked-cve-2015-1370-fix/)
- [mathjax CVE-2018-1999024 fix: upgrade to 2.7.4](/patchpilot-audit-action/fixes/mathjax-cve-2018-1999024-fix/)
- [merge CVE-2018-16469 fix: upgrade to 1.2.1](/patchpilot-audit-action/fixes/merge-cve-2018-16469-fix/)
- [micromatch CVE-2024-4067 fix: upgrade to 4.0.8](/patchpilot-audit-action/fixes/micromatch-cve-2024-4067-fix/)
- [minimatch CVE-2016-10540 fix: upgrade to 3.0.2](/patchpilot-audit-action/fixes/minimatch-cve-2016-10540-fix/)
- [minimatch CVE-2022-3517 fix: upgrade to 3.0.5](/patchpilot-audit-action/fixes/minimatch-cve-2022-3517-fix/)
- [minimatch CVE-2026-118764 fix: upgrade to 11.0.1](/patchpilot-audit-action/fixes/minimatch-cve-2026-118764-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
