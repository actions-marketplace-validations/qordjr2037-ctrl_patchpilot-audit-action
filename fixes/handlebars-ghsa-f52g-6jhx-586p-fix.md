---
sitemap: false
noindex: true
title: "handlebars GHSA-f52g-6jhx-586p fix: upgrade to 4.4.5"
description: "Denial of Service in handlebars. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/handlebars-ghsa-f52g-6jhx-586p-fix/
---
{% raw %}
# handlebars GHSA-f52g-6jhx-586p fix: upgrade to 4.4.5

Denial of Service in handlebars. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-f52g-6jhx-586p is

Denial of Service in handlebars.

Affected versions of handlebars are vulnerable to Denial of Service. The package's parser may be forced into an endless loop while processing specially-crafted templates. This may allow attackers to exhaust system resources leading to Denial of Service.

Upgrade to version 4.4.5 or later.

Source: GitHub Advisory Database GHSA-f52g-6jhx-586p, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 4.0.0 up to (not including) 4.4.5 are affected; 4.4.5 fixes it.

## How to fix it with npm

- If handlebars is a direct dependency: npm install handlebars@4.4.5
- See every copy in your tree: npm ls handlebars
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "handlebars": "4.4.5" }, then run npm install.
- Run npm audit again; GHSA-f52g-6jhx-586p should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://www.npmjs.com/advisories/1300>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=handlebars-ghsa-f52g-6jhx-586p-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [handlebars GHSA-f52g-6jhx-586p fix: upgrade to 4.4.5](https://4eok.185.8.106.224.sslip.io/g/o108-handlebars-ghsa-f52g-6jhx-586p-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [handlebars GHSA-7rx3-28cr-v5wh fix: upgrade to 4.7.9](/patchpilot-audit-action/fixes/handlebars-ghsa-7rx3-28cr-v5wh-fix/)
- [handlebars GHSA-g9r4-xpmj-mj65 fix: upgrade to 4.5.3](/patchpilot-audit-action/fixes/handlebars-ghsa-g9r4-xpmj-mj65-fix/)
- [handlebars GHSA-442j-39wm-28r2 fix: upgrade to 4.7.9](/patchpilot-audit-action/fixes/handlebars-ghsa-442j-39wm-28r2-fix/)
- [handlebars GHSA-2cf5-4w76-r9qv fix: upgrade to 4.5.2](/patchpilot-audit-action/fixes/handlebars-ghsa-2cf5-4w76-r9qv-fix/)
- [handlebars CVE-2026-33939 fix: upgrade to 4.7.9](/patchpilot-audit-action/fixes/handlebars-cve-2026-33939-fix/)
- [handlebars CVE-2026-33938 fix: upgrade to 4.7.9](/patchpilot-audit-action/fixes/handlebars-cve-2026-33938-fix/)
- [hapi CVE-2014-3742 fix: upgrade to 2.2.0](/patchpilot-audit-action/fixes/hapi-cve-2014-3742-fix/)
- [hapi CVE-2014-4671 fix: upgrade to 6.1.0](/patchpilot-audit-action/fixes/hapi-cve-2014-4671-fix/)
- [hapi CVE-2015-9243 fix: upgrade to 11.1.4](/patchpilot-audit-action/fixes/hapi-cve-2015-9243-fix/)
- [@hapi/hapi GHSA-23vw-mhv5-grv5 fix: upgrade to 19.1.1](/patchpilot-audit-action/fixes/hapi-hapi-ghsa-23vw-mhv5-grv5-fix/)
- [@hapi/hoek CVE-2020-36604 fix: upgrade to 9.0.3](/patchpilot-audit-action/fixes/hapi-hoek-cve-2020-36604-fix/)
- [handlebars CVE-2026-33937 fix: upgrade to 4.7.9](/patchpilot-audit-action/fixes/handlebars-cve-2026-33937-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
