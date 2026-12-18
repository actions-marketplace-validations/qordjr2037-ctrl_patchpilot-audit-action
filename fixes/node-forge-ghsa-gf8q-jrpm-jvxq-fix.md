---
sitemap: false
noindex: true
title: "node-forge GHSA-gf8q-jrpm-jvxq fix: upgrade to 1.0.0"
description: "URL parsing in node-forge could lead to undesired behavior.. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a…"
permalink: /fixes/node-forge-ghsa-gf8q-jrpm-jvxq-fix/
---
{% raw %}
# node-forge GHSA-gf8q-jrpm-jvxq fix: upgrade to 1.0.0

URL parsing in node-forge could lead to undesired behavior.. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a…

## What GHSA-gf8q-jrpm-jvxq is

URL parsing in node-forge could lead to undesired behavior..

Source: GitHub Advisory Database GHSA-gf8q-jrpm-jvxq, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 1.0.0 are affected; 1.0.0 fixes it.

## How to fix it with npm

- If node-forge is a direct dependency: npm install node-forge@1.0.0
- See every copy in your tree: npm ls node-forge
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "node-forge": "1.0.0" }, then run npm install.
- Run npm audit again; GHSA-gf8q-jrpm-jvxq should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 1, reaching 1.0.0 is a major upgrade and may need code changes.

## References

- <https://github.com/digitalbazaar/forge/security/advisories/GHSA-gf8q-jrpm-jvxq>
- <https://nvd.nist.gov/vuln/detail/CVE-2022-0122>
- <https://github.com/digitalbazaar/forge>
- <https://www.huntr.dev/bounties/41852c50-3c6d-4703-8c55-4db27164a4ae>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=node-forge-ghsa-gf8q-jrpm-jvxq-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [node-forge GHSA-gf8q-jrpm-jvxq fix: upgrade to 1.0.0](https://4eok.185.8.106.224.sslip.io/g/o108-node-forge-ghsa-gf8q-jrpm-jvxq-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [node-forge GHSA-5rrq-pxf6-6jx5 fix: upgrade to 1.0.0](/patchpilot-audit-action/fixes/node-forge-ghsa-5rrq-pxf6-6jx5-fix/)
- [node-forge CVE-2026-85393 fix: upgrade to 1.4.1](/patchpilot-audit-action/fixes/node-forge-cve-2026-85393-fix/)
- [node-forge CVE-2026-33896 fix: upgrade to 1.4.0](/patchpilot-audit-action/fixes/node-forge-cve-2026-33896-fix/)
- [node-forge CVE-2026-33891 fix: upgrade to 1.4.0](/patchpilot-audit-action/fixes/node-forge-cve-2026-33891-fix/)
- [node-forge CVE-2026-125335 fix: upgrade to 1.4.3](/patchpilot-audit-action/fixes/node-forge-cve-2026-125335-fix/)
- [node-forge CVE-2026-125334 fix: upgrade to 1.4.3](/patchpilot-audit-action/fixes/node-forge-cve-2026-125334-fix/)
- [node-red CVE-2019-15607 fix: upgrade to 0.20.8](/patchpilot-audit-action/fixes/node-red-cve-2019-15607-fix/)
- [node-red GHSA-5g6j-8hv4-vfgj fix: upgrade to 0.18.6](/patchpilot-audit-action/fixes/node-red-ghsa-5g6j-8hv4-vfgj-fix/)
- [node-sass GHSA-9v62-24cr-58cx fix: upgrade to 4.13.1](/patchpilot-audit-action/fixes/node-sass-ghsa-9v62-24cr-58cx-fix/)
- [node-tar CVE-2024-28863 fix: upgrade to 6.2.1](/patchpilot-audit-action/fixes/node-tar-cve-2024-28863-fix/)
- [nodemailer CVE-2024-58379 fix: upgrade to 6.9.9](/patchpilot-audit-action/fixes/nodemailer-cve-2024-58379-fix/)
- [nodemailer CVE-2026-100699 fix: upgrade to 10.0.9](/patchpilot-audit-action/fixes/nodemailer-cve-2026-100699-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
