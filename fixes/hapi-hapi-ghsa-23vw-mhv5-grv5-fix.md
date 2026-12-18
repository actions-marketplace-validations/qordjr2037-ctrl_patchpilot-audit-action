---
title: "@hapi/hapi GHSA-23vw-mhv5-grv5 fix: upgrade to 19.1.1"
description: "Denial of Service in @hapi/hapi. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/hapi-hapi-ghsa-23vw-mhv5-grv5-fix/
---
{% raw %}
# @hapi/hapi GHSA-23vw-mhv5-grv5 fix: upgrade to 19.1.1

Denial of Service in @hapi/hapi. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-23vw-mhv5-grv5 is

Denial of Service in @hapi/hapi.

Versions of @hapi/hapi prior to 18.4.1 or 19.1.1 are vulnerable to Denial of Service. The CORS request handler has a vulnerability which will cause the function to throw a system error if the header contains some invalid values. If no unhandled exception handler is available, the application will exist, allowing an attacker to shut down services.

Upgrade to versions 18.4.1, 19.1.1 or later.

Source: GitHub Advisory Database GHSA-23vw-mhv5-grv5, licensed CC-BY 4.0.

## Affected versions and the fixed version

- Versions before 18.4.1 are affected; 18.4.1 fixes it.
- Versions from 19.0.0 up to (not including) 19.1.1 are affected; 19.1.1 fixes it.

## How to fix it with npm

- If @hapi/hapi is a direct dependency: npm install @hapi/hapi@19.1.1 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls @hapi/hapi
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "@hapi/hapi": "19.1.1" }, then run npm install.
- Run npm audit again; GHSA-23vw-mhv5-grv5 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 18, reaching 18.4.1 is a major upgrade and may need code changes.

## References

- <https://www.npmjs.com/advisories/1482>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=hapi-hapi-ghsa-23vw-mhv5-grv5-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [@hapi/hapi GHSA-23vw-mhv5-grv5 fix: upgrade to 19.1.1](https://4eok.185.8.106.224.sslip.io/g/o108-hapi-hapi-ghsa-23vw-mhv5-grv5-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.

Which of your advisories are safe to fix and which need a breaking upgrade: paste `npm audit --json` into the [free audit summary](/patchpilot-audit-action/audit-report/).
## Related npm advisory fixes

- [@hapi/hoek CVE-2020-36604 fix: upgrade to 9.0.3](/patchpilot-audit-action/fixes/hapi-hoek-cve-2020-36604-fix/)
- [hapi CVE-2015-9243 fix: upgrade to 11.1.4](/patchpilot-audit-action/fixes/hapi-cve-2015-9243-fix/)
- [hawk CVE-2016-2515 fix: upgrade to 4.1.1](/patchpilot-audit-action/fixes/hawk-cve-2016-2515-fix/)
- [hapi CVE-2014-4671 fix: upgrade to 6.1.0](/patchpilot-audit-action/fixes/hapi-cve-2014-4671-fix/)
- [hawk CVE-2022-29167 fix: upgrade to 9.0.1](/patchpilot-audit-action/fixes/hawk-cve-2022-29167-fix/)
- [hapi CVE-2014-3742 fix: upgrade to 2.2.0](/patchpilot-audit-action/fixes/hapi-cve-2014-3742-fix/)
- [helmet-csp GHSA-c3m8-x3cg-qm2c fix: upgrade to 2.9.1](/patchpilot-audit-action/fixes/helmet-csp-ghsa-c3m8-x3cg-qm2c-fix/)
- [handlebars GHSA-g9r4-xpmj-mj65 fix: upgrade to 4.5.3](/patchpilot-audit-action/fixes/handlebars-ghsa-g9r4-xpmj-mj65-fix/)
- [highlight.js GHSA-7wwv-vh3v-89cq fix: upgrade to 10.4.1](/patchpilot-audit-action/fixes/highlight-js-ghsa-7wwv-vh3v-89cq-fix/)
- [handlebars GHSA-f52g-6jhx-586p fix: upgrade to 4.4.5](/patchpilot-audit-action/fixes/handlebars-ghsa-f52g-6jhx-586p-fix/)
- [hosted-git-info CVE-2021-23362 fix: upgrade to 3.0.8](/patchpilot-audit-action/fixes/hosted-git-info-cve-2021-23362-fix/)
- [handlebars GHSA-7rx3-28cr-v5wh fix: upgrade to 4.7.9](/patchpilot-audit-action/fixes/handlebars-ghsa-7rx3-28cr-v5wh-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
