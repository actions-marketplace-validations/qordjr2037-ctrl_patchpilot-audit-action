---
sitemap: false
noindex: true
title: "next GHSA-5vj8-3v2h-h38v fix: upgrade to 5.1.0"
description: "Remote Code Execution in next. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/next-ghsa-5vj8-3v2h-h38v-fix/
---
{% raw %}
# next GHSA-5vj8-3v2h-h38v fix: upgrade to 5.1.0

Remote Code Execution in next. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-5vj8-3v2h-h38v is

Remote Code Execution in next.

Source: GitHub Advisory Database GHSA-5vj8-3v2h-h38v, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 0.9.9 up to (not including) 5.1.0 are affected; 5.1.0 fixes it.

## How to fix it with npm

- If next is a direct dependency: npm install next@5.1.0
- See every copy in your tree: npm ls next
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "next": "5.1.0" }, then run npm install.
- Run npm audit again; GHSA-5vj8-3v2h-h38v should no longer be listed.

## Will the upgrade break my code?

For the 0.x line the fix is in a new major version (5.1.0), so APIs may have changed. Read the next changelog between your version and the fixed one before merging, and expect code changes.

## References

- <https://github.com/vercel/next.js>
- <https://www.npmjs.com/advisories/1538>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=next-ghsa-5vj8-3v2h-h38v-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [next GHSA-5vj8-3v2h-h38v fix: upgrade to 5.1.0](https://4eok.185.8.106.224.sslip.io/g/o108-next-ghsa-5vj8-3v2h-h38v-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [next GHSA-5j59-xgg2-r9c4 fix: upgrade to 16.1.0-canary.19](/patchpilot-audit-action/fixes/next-ghsa-5j59-xgg2-r9c4-fix/)
- [next GHSA-673q-mjm6-r5xr fix: upgrade to 16.4.1](/patchpilot-audit-action/fixes/next-ghsa-673q-mjm6-r5xr-fix/)
- [next GHSA-2xp9-vwfh-vxw4 fix: upgrade to 16.3.3](/patchpilot-audit-action/fixes/next-ghsa-2xp9-vwfh-vxw4-fix/)
- [next GHSA-8h8q-6873-q5fj fix: upgrade to 16.2.5](/patchpilot-audit-action/fixes/next-ghsa-8h8q-6873-q5fj-fix/)
- [next GHSA-2464-fhr4-w9xw fix: upgrade to 16.4.1](/patchpilot-audit-action/fixes/next-ghsa-2464-fhr4-w9xw-fix/)
- [next GHSA-9qr9-h5gf-34mp fix: upgrade to 16.0.7](/patchpilot-audit-action/fixes/next-ghsa-9qr9-h5gf-34mp-fix/)
- [next GHSA-h25m-26qc-wcjf fix: upgrade to 16.1.5](/patchpilot-audit-action/fixes/next-ghsa-h25m-26qc-wcjf-fix/)
- [next CVE-2026-94544 fix: upgrade to 16.3.8](/patchpilot-audit-action/fixes/next-cve-2026-94544-fix/)
- [node-forge CVE-2022-24771 fix: upgrade to 1.3.0](/patchpilot-audit-action/fixes/node-forge-cve-2022-24771-fix/)
- [next CVE-2026-94543 fix: upgrade to 16.3.8](/patchpilot-audit-action/fixes/next-cve-2026-94543-fix/)
- [node-forge CVE-2022-24773 fix: upgrade to 1.3.0](/patchpilot-audit-action/fixes/node-forge-cve-2022-24773-fix/)
- [next CVE-2026-94486 fix: upgrade to 16.3.8](/patchpilot-audit-action/fixes/next-cve-2026-94486-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
