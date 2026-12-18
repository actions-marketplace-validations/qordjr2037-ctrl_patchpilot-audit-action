---
sitemap: false
noindex: true
title: "node-red GHSA-5g6j-8hv4-vfgj fix: upgrade to 0.18.6"
description: "Cross-Site Scripting in node-red. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/node-red-ghsa-5g6j-8hv4-vfgj-fix/
---
{% raw %}
# node-red GHSA-5g6j-8hv4-vfgj fix: upgrade to 0.18.6

Cross-Site Scripting in node-red. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-5g6j-8hv4-vfgj is

Cross-Site Scripting in node-red.

Versions of node-red prior to 0.18.6 are vulnerable to Cross-Site Scripting (XSS). The package fails to sanitize the name field in new items, allowing attackers to execute arbitrary JavaScript in the victim's browser.

Upgrade to version 0.18.6 or later.

Source: GitHub Advisory Database GHSA-5g6j-8hv4-vfgj, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 0.18.6 are affected; 0.18.6 fixes it.

## How to fix it with npm

- If node-red is a direct dependency: npm install node-red@0.18.6
- See every copy in your tree: npm ls node-red
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "node-red": "0.18.6" }, then run npm install.
- Run npm audit again; GHSA-5g6j-8hv4-vfgj should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://hackerone.com/reports/349146>
- <https://www.npmjs.com/advisories/993>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=node-red-ghsa-5g6j-8hv4-vfgj-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [node-red GHSA-5g6j-8hv4-vfgj fix: upgrade to 0.18.6](https://4eok.185.8.106.224.sslip.io/g/o108-node-red-ghsa-5g6j-8hv4-vfgj-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [node-red CVE-2019-15607 fix: upgrade to 0.20.8](/patchpilot-audit-action/fixes/node-red-cve-2019-15607-fix/)
- [node-sass GHSA-9v62-24cr-58cx fix: upgrade to 4.13.1](/patchpilot-audit-action/fixes/node-sass-ghsa-9v62-24cr-58cx-fix/)
- [node-tar CVE-2024-28863 fix: upgrade to 6.2.1](/patchpilot-audit-action/fixes/node-tar-cve-2024-28863-fix/)
- [node-forge GHSA-gf8q-jrpm-jvxq fix: upgrade to 1.0.0](/patchpilot-audit-action/fixes/node-forge-ghsa-gf8q-jrpm-jvxq-fix/)
- [nodemailer CVE-2024-58379 fix: upgrade to 6.9.9](/patchpilot-audit-action/fixes/nodemailer-cve-2024-58379-fix/)
- [node-forge GHSA-5rrq-pxf6-6jx5 fix: upgrade to 1.0.0](/patchpilot-audit-action/fixes/node-forge-ghsa-5rrq-pxf6-6jx5-fix/)
- [nodemailer CVE-2026-100699 fix: upgrade to 10.0.9](/patchpilot-audit-action/fixes/nodemailer-cve-2026-100699-fix/)
- [node-forge CVE-2026-85393 fix: upgrade to 1.4.1](/patchpilot-audit-action/fixes/node-forge-cve-2026-85393-fix/)
- [nodemailer CVE-2026-100701 fix: upgrade to 10.0.2](/patchpilot-audit-action/fixes/nodemailer-cve-2026-100701-fix/)
- [node-forge CVE-2026-33896 fix: upgrade to 1.4.0](/patchpilot-audit-action/fixes/node-forge-cve-2026-33896-fix/)
- [nodemailer CVE-2026-100702 fix: upgrade to 10.0.2](/patchpilot-audit-action/fixes/nodemailer-cve-2026-100702-fix/)
- [node-forge CVE-2026-33891 fix: upgrade to 1.4.0](/patchpilot-audit-action/fixes/node-forge-cve-2026-33891-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
