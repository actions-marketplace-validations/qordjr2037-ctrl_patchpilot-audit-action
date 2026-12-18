---
sitemap: false
noindex: true
title: "handlebars GHSA-g9r4-xpmj-mj65 fix: upgrade to 4.5.3"
description: "Prototype Pollution in handlebars. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/handlebars-ghsa-g9r4-xpmj-mj65-fix/
---
{% raw %}
# handlebars GHSA-g9r4-xpmj-mj65 fix: upgrade to 4.5.3

Prototype Pollution in handlebars. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-g9r4-xpmj-mj65 is

Prototype Pollution in handlebars.

Versions of handlebars prior to 3.0.8 or 4.5.3 are vulnerable to prototype pollution. It is possible to add or modify properties to the Object prototype through a malicious template. This may allow attackers to crash the application or execute Arbitrary Code in specific conditions.

Upgrade to version 3.0.8, 4.5.3 or later.

Source: GitHub Advisory Database GHSA-g9r4-xpmj-mj65, licensed CC-BY 4.0.

## Affected versions and the fixed version

- Versions before 3.0.8 are affected; 3.0.8 fixes it.
- Versions from 4.0.0 up to (not including) 4.5.3 are affected; 4.5.3 fixes it.

## How to fix it with npm

- If handlebars is a direct dependency: npm install handlebars@4.5.3 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls handlebars
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "handlebars": "4.5.3" }, then run npm install.
- Run npm audit again; GHSA-g9r4-xpmj-mj65 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 3, reaching 3.0.8 is a major upgrade and may need code changes.

## References

- <https://www.npmjs.com/advisories/1325>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=handlebars-ghsa-g9r4-xpmj-mj65-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [handlebars GHSA-g9r4-xpmj-mj65 fix: upgrade to 4.5.3](https://4eok.185.8.106.224.sslip.io/g/o108-handlebars-ghsa-g9r4-xpmj-mj65-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [handlebars GHSA-f52g-6jhx-586p fix: upgrade to 4.4.5](/patchpilot-audit-action/fixes/handlebars-ghsa-f52g-6jhx-586p-fix/)
- [handlebars GHSA-7rx3-28cr-v5wh fix: upgrade to 4.7.9](/patchpilot-audit-action/fixes/handlebars-ghsa-7rx3-28cr-v5wh-fix/)
- [handlebars GHSA-442j-39wm-28r2 fix: upgrade to 4.7.9](/patchpilot-audit-action/fixes/handlebars-ghsa-442j-39wm-28r2-fix/)
- [handlebars GHSA-2cf5-4w76-r9qv fix: upgrade to 4.5.2](/patchpilot-audit-action/fixes/handlebars-ghsa-2cf5-4w76-r9qv-fix/)
- [handlebars CVE-2026-33939 fix: upgrade to 4.7.9](/patchpilot-audit-action/fixes/handlebars-cve-2026-33939-fix/)
- [handlebars CVE-2026-33938 fix: upgrade to 4.7.9](/patchpilot-audit-action/fixes/handlebars-cve-2026-33938-fix/)
- [hapi CVE-2014-3742 fix: upgrade to 2.2.0](/patchpilot-audit-action/fixes/hapi-cve-2014-3742-fix/)
- [hapi CVE-2014-4671 fix: upgrade to 6.1.0](/patchpilot-audit-action/fixes/hapi-cve-2014-4671-fix/)
- [hapi CVE-2015-9243 fix: upgrade to 11.1.4](/patchpilot-audit-action/fixes/hapi-cve-2015-9243-fix/)
- [@hapi/hapi GHSA-23vw-mhv5-grv5 fix: upgrade to 19.1.1](/patchpilot-audit-action/fixes/hapi-hapi-ghsa-23vw-mhv5-grv5-fix/)
- [@hapi/hoek CVE-2020-36604 fix: upgrade to 9.0.3](/patchpilot-audit-action/fixes/hapi-hoek-cve-2020-36604-fix/)
- [hawk CVE-2016-2515 fix: upgrade to 4.1.1](/patchpilot-audit-action/fixes/hawk-cve-2016-2515-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
