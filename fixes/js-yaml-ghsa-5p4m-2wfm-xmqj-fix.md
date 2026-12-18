---
sitemap: false
noindex: true
title: "js-yaml GHSA-5p4m-2wfm-xmqj fix: upgrade to 4.3.1"
description: "JS-YAML: Quadratic CPU consumption in !!omap resolution (3.x and 4.x) — CVE-2026-59870 fix not backported. Affected versions, the fixed version, the npm…"
permalink: /fixes/js-yaml-ghsa-5p4m-2wfm-xmqj-fix/
---
{% raw %}
# js-yaml GHSA-5p4m-2wfm-xmqj fix: upgrade to 4.3.1

JS-YAML: Quadratic CPU consumption in !!omap resolution (3.x and 4.x) — CVE-2026-59870 fix not backported. Affected versions, the fixed version, the npm…

## What GHSA-5p4m-2wfm-xmqj is

JS-YAML: Quadratic CPU consumption in !!omap resolution (3.x and 4.x) — CVE-2026-59870 fix not backported.

Source: GitHub Advisory Database GHSA-5p4m-2wfm-xmqj, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 4.0.0 up to (not including) 4.3.1 are affected; 4.3.1 fixes it.

Versions from 3.0.0 up to (not including) 3.15.1 are affected; 3.15.1 fixes it.

## How to fix it with npm

- If js-yaml is a direct dependency: npm install js-yaml@4.3.1 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls js-yaml
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "js-yaml": "4.3.1" }, then run npm install.
- Run npm audit again; GHSA-5p4m-2wfm-xmqj should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/nodeca/js-yaml/security/advisories/GHSA-5p4m-2wfm-xmqj>
- <https://github.com/nodeca/js-yaml>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=js-yaml-ghsa-5p4m-2wfm-xmqj-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [js-yaml GHSA-5p4m-2wfm-xmqj fix: upgrade to 4.3.1](https://4eok.185.8.106.224.sslip.io/g/o108-js-yaml-ghsa-5p4m-2wfm-xmqj-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [js-yaml GHSA-2pr6-76vf-7546 fix: upgrade to 3.13.0](/patchpilot-audit-action/fixes/js-yaml-ghsa-2pr6-76vf-7546-fix/)
- [js-yaml GHSA-8j8c-7jfh-h6hx fix: upgrade to 3.13.1](/patchpilot-audit-action/fixes/js-yaml-ghsa-8j8c-7jfh-h6hx-fix/)
- [js-yaml CVE-2026-84375 fix: upgrade to 4.3.2](/patchpilot-audit-action/fixes/js-yaml-cve-2026-84375-fix/)
- [js-yaml CVE-2026-59870 fix: upgrade to 5.2.1](/patchpilot-audit-action/fixes/js-yaml-cve-2026-59870-fix/)
- [js-yaml CVE-2026-59869 fix: upgrade to 4.3.0](/patchpilot-audit-action/fixes/js-yaml-cve-2026-59869-fix/)
- [js-yaml CVE-2026-59868 fix: upgrade to 5.2.0](/patchpilot-audit-action/fixes/js-yaml-cve-2026-59868-fix/)
- [json-schema CVE-2021-3918 fix: upgrade to 0.4.0](/patchpilot-audit-action/fixes/json-schema-cve-2021-3918-fix/)
- [json5 CVE-2022-46175 fix: upgrade to 2.2.2](/patchpilot-audit-action/fixes/json5-cve-2022-46175-fix/)
- [jsonpath CVE-2026-1615 fix: upgrade to 1.3.0](/patchpilot-audit-action/fixes/jsonpath-cve-2026-1615-fix/)
- [jsonpath-plus CVE-2025-1302 fix: upgrade to 10.3.0](/patchpilot-audit-action/fixes/jsonpath-plus-cve-2025-1302-fix/)
- [jsonpointer CVE-2021-23807 fix: upgrade to 5.0.0](/patchpilot-audit-action/fixes/jsonpointer-cve-2021-23807-fix/)
- [js-yaml CVE-2026-53550 fix: upgrade to 4.2.0](/patchpilot-audit-action/fixes/js-yaml-cve-2026-53550-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
