---
sitemap: false
noindex: true
title: "fast-xml-parser GHSA-gpv5-7x3g-ghjv fix: upgrade to 4.2.5"
description: "fast-xml-parser regex vulnerability patch could be improved from a safety perspective. Affected versions, the fixed version, the npm commands to upgrade,…"
permalink: /fixes/fast-xml-parser-ghsa-gpv5-7x3g-ghjv-fix/
---
{% raw %}
# fast-xml-parser GHSA-gpv5-7x3g-ghjv fix: upgrade to 4.2.5

fast-xml-parser regex vulnerability patch could be improved from a safety perspective. Affected versions, the fixed version, the npm commands to upgrade,…

## What GHSA-gpv5-7x3g-ghjv is

fast-xml-parser regex vulnerability patch could be improved from a safety perspective.

so the safest way to validate an entity name is to build a regex to represent this expression and check whether the name given matches the regex. (Something along the lines of /^[name start char class][name char class]*$/.) There's probably a nice way to simplify the explicit list rather than typing it out verbatim using Unicode character properties, but I don't know enough to do so.

Source: GitHub Advisory Database GHSA-gpv5-7x3g-ghjv, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 4.2.4 up to (not including) 4.2.5 are affected; 4.2.5 fixes it.

## How to fix it with npm

- If fast-xml-parser is a direct dependency: npm install fast-xml-parser@4.2.5
- See every copy in your tree: npm ls fast-xml-parser
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "fast-xml-parser": "4.2.5" }, then run npm install.
- Run npm audit again; GHSA-gpv5-7x3g-ghjv should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/NaturalIntelligence/fast-xml-parser/security/advisories/GHSA-6w63-h3fj-q4vw>
- <https://github.com/NaturalIntelligence/fast-xml-parser/security/advisories/GHSA-gpv5-7x3g-ghjv>
- <https://github.com/NaturalIntelligence/fast-xml-parser/commit/9a880b887916855c3a510869fd1ee268d7fe58b1>
- <https://github.com/NaturalIntelligence/fast-xml-parser>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=fast-xml-parser-ghsa-gpv5-7x3g-ghjv-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [fast-xml-parser GHSA-gpv5-7x3g-ghjv fix: upgrade to 4.2.5](https://4eok.185.8.106.224.sslip.io/g/o108-fast-xml-parser-ghsa-gpv5-7x3g-ghjv-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [fast-xml-parser CVE-2026-73569 fix: upgrade to 5.10.1](/patchpilot-audit-action/fixes/fast-xml-parser-cve-2026-73569-fix/)
- [fast-xml-parser CVE-2026-41650 fix: upgrade to 5.7.0](/patchpilot-audit-action/fixes/fast-xml-parser-cve-2026-41650-fix/)
- [fast-xml-parser CVE-2026-33036 fix: upgrade to 5.5.6](/patchpilot-audit-action/fixes/fast-xml-parser-cve-2026-33036-fix/)
- [fast-xml-parser CVE-2026-27942 fix: upgrade to 5.3.8](/patchpilot-audit-action/fixes/fast-xml-parser-cve-2026-27942-fix/)
- [fast-xml-parser CVE-2026-25128 fix: upgrade to 5.3.4](/patchpilot-audit-action/fixes/fast-xml-parser-cve-2026-25128-fix/)
- [fast-xml-parser CVE-2026-141469 fix: upgrade to 5.12.1](/patchpilot-audit-action/fixes/fast-xml-parser-cve-2026-141469-fix/)
- [fastify CVE-2022-39288 fix: upgrade to 4.8.1](/patchpilot-audit-action/fixes/fastify-cve-2022-39288-fix/)
- [fastify CVE-2022-41919 fix: upgrade to 4.10.2](/patchpilot-audit-action/fixes/fastify-cve-2022-41919-fix/)
- [fastify CVE-2025-32442 fix: upgrade to 5.8.5](/patchpilot-audit-action/fixes/fastify-cve-2025-32442-fix/)
- [fastify CVE-2026-107832 fix: upgrade to 5.12.6](/patchpilot-audit-action/fixes/fastify-cve-2026-107832-fix/)
- [fastify CVE-2026-16732 fix: upgrade to 5.12.1](/patchpilot-audit-action/fixes/fastify-cve-2026-16732-fix/)
- [fastify CVE-2026-3419 fix: upgrade to 5.8.1](/patchpilot-audit-action/fixes/fastify-cve-2026-3419-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
