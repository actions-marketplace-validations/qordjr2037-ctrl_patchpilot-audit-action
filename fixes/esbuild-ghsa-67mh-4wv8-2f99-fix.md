---
sitemap: false
noindex: true
title: "esbuild GHSA-67mh-4wv8-2f99 fix: upgrade to 0.25.0"
description: "esbuild enables any website to send any requests to the development server and read the response. Affected versions, the fixed version, the npm commands to…"
permalink: /fixes/esbuild-ghsa-67mh-4wv8-2f99-fix/
---
{% raw %}
# esbuild GHSA-67mh-4wv8-2f99 fix: upgrade to 0.25.0

esbuild enables any website to send any requests to the development server and read the response. Affected versions, the fixed version, the npm commands to…

## What GHSA-67mh-4wv8-2f99 is

esbuild enables any website to send any requests to the development server and read the response.

Source: GitHub Advisory Database GHSA-67mh-4wv8-2f99, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 0.25.0 are affected; 0.25.0 fixes it.

## How to fix it with npm

- If esbuild is a direct dependency: npm install esbuild@0.25.0
- See every copy in your tree: npm ls esbuild
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "esbuild": "0.25.0" }, then run npm install.
- Run npm audit again; GHSA-67mh-4wv8-2f99 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99>
- <https://github.com/evanw/esbuild/commit/de85afd65edec9ebc44a11e245fd9e9a2e99760d>
- <https://github.com/evanw/esbuild>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=esbuild-ghsa-67mh-4wv8-2f99-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [esbuild GHSA-67mh-4wv8-2f99 fix: upgrade to 0.25.0](https://4eok.185.8.106.224.sslip.io/g/o108-esbuild-ghsa-67mh-4wv8-2f99-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [esbuild GHSA-g7r4-m6w7-qqqr fix: upgrade to 0.28.1](/patchpilot-audit-action/fixes/esbuild-ghsa-g7r4-m6w7-qqqr-fix/)
- [es5-ext CVE-2024-27088 fix: upgrade to 0.10.63](/patchpilot-audit-action/fixes/es5-ext-cve-2024-27088-fix/)
- [express CVE-2014-6393 fix: upgrade to 4.5.0](/patchpilot-audit-action/fixes/express-cve-2014-6393-fix/)
- [engine.io CVE-2026-59724 fix: upgrade to 6.6.7](/patchpilot-audit-action/fixes/engine-io-cve-2026-59724-fix/)
- [express CVE-2024-10491 fix: upgrade to 4.0.0-rc1](/patchpilot-audit-action/fixes/express-cve-2024-10491-fix/)
- [engine.io CVE-2026-144306 fix: upgrade to 6.6.13](/patchpilot-audit-action/fixes/engine-io-cve-2026-144306-fix/)
- [express CVE-2024-9266 fix: upgrade to 4.0.0-rc1](/patchpilot-audit-action/fixes/express-cve-2024-9266-fix/)
- [engine.io CVE-2026-102599 fix: upgrade to 6.6.10](/patchpilot-audit-action/fixes/engine-io-cve-2026-102599-fix/)
- [fast-xml-parser CVE-2023-34104 fix: upgrade to 4.2.4](/patchpilot-audit-action/fixes/fast-xml-parser-cve-2023-34104-fix/)
- [engine.io CVE-2022-21676 fix: upgrade to 6.1.1](/patchpilot-audit-action/fixes/engine-io-cve-2022-21676-fix/)
- [fast-xml-parser CVE-2026-126066 fix: upgrade to 5.12.0](/patchpilot-audit-action/fixes/fast-xml-parser-cve-2026-126066-fix/)
- [engine.io-client CVE-2016-10536 fix: upgrade to 1.6.9](/patchpilot-audit-action/fixes/engine-io-client-cve-2016-10536-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
