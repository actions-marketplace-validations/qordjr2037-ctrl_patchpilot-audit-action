---
sitemap: false
noindex: true
title: "node-sass GHSA-9v62-24cr-58cx fix: upgrade to 4.13.1"
description: "Denial of Service in node-sass. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/node-sass-ghsa-9v62-24cr-58cx-fix/
---
{% raw %}
# node-sass GHSA-9v62-24cr-58cx fix: upgrade to 4.13.1

Denial of Service in node-sass. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-9v62-24cr-58cx is

Denial of Service in node-sass.

Affected versions of node-sass are vulnerable to Denial of Service (DoS). Crafted objects passed to the renderSync function may trigger C++ assertions in CustomImporterBridge::get_importer_entry and CustomImporterBridge::post_process_return_value that crash the Node process. This may allow attackers to crash the system's running Node process and lead to Denial of Service.

Upgrade to version 4.13.1 or later

Source: GitHub Advisory Database GHSA-9v62-24cr-58cx, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 3.3.0 up to (not including) 4.13.1 are affected; 4.13.1 fixes it.

## How to fix it with npm

- If node-sass is a direct dependency: npm install node-sass@4.13.1
- See every copy in your tree: npm ls node-sass
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "node-sass": "4.13.1" }, then run npm install.
- Run npm audit again; GHSA-9v62-24cr-58cx should no longer be listed.

## Will the upgrade break my code?

For the 3.x line the fix is in a new major version (4.13.1), so APIs may have changed. Read the node-sass changelog between your version and the fixed one before merging, and expect code changes.

## References

- <https://github.com/sass/node-sass/commit/338fd7a14d3b8bd374a382336df16f9c6792b884>
- <https://github.com/sass/node-sass>
- <https://www.npmjs.com/advisories/961>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=node-sass-ghsa-9v62-24cr-58cx-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [node-sass GHSA-9v62-24cr-58cx fix: upgrade to 4.13.1](https://4eok.185.8.106.224.sslip.io/g/o108-node-sass-ghsa-9v62-24cr-58cx-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [node-tar CVE-2024-28863 fix: upgrade to 6.2.1](/patchpilot-audit-action/fixes/node-tar-cve-2024-28863-fix/)
- [node-red GHSA-5g6j-8hv4-vfgj fix: upgrade to 0.18.6](/patchpilot-audit-action/fixes/node-red-ghsa-5g6j-8hv4-vfgj-fix/)
- [nodemailer CVE-2024-58379 fix: upgrade to 6.9.9](/patchpilot-audit-action/fixes/nodemailer-cve-2024-58379-fix/)
- [node-red CVE-2019-15607 fix: upgrade to 0.20.8](/patchpilot-audit-action/fixes/node-red-cve-2019-15607-fix/)
- [nodemailer CVE-2026-100699 fix: upgrade to 10.0.9](/patchpilot-audit-action/fixes/nodemailer-cve-2026-100699-fix/)
- [node-forge GHSA-gf8q-jrpm-jvxq fix: upgrade to 1.0.0](/patchpilot-audit-action/fixes/node-forge-ghsa-gf8q-jrpm-jvxq-fix/)
- [nodemailer CVE-2026-100701 fix: upgrade to 10.0.2](/patchpilot-audit-action/fixes/nodemailer-cve-2026-100701-fix/)
- [node-forge GHSA-5rrq-pxf6-6jx5 fix: upgrade to 1.0.0](/patchpilot-audit-action/fixes/node-forge-ghsa-5rrq-pxf6-6jx5-fix/)
- [nodemailer CVE-2026-100702 fix: upgrade to 10.0.2](/patchpilot-audit-action/fixes/nodemailer-cve-2026-100702-fix/)
- [node-forge CVE-2026-85393 fix: upgrade to 1.4.1](/patchpilot-audit-action/fixes/node-forge-cve-2026-85393-fix/)
- [nodemailer CVE-2026-110869 fix: upgrade to 10.0.13](/patchpilot-audit-action/fixes/nodemailer-cve-2026-110869-fix/)
- [node-forge CVE-2026-33896 fix: upgrade to 1.4.0](/patchpilot-audit-action/fixes/node-forge-cve-2026-33896-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
