---
sitemap: false
noindex: true
title: "next GHSA-8h8q-6873-q5fj fix: upgrade to 16.2.5"
description: "Next.js Vulnerable to Denial of Service with Server Components. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a…"
permalink: /fixes/next-ghsa-8h8q-6873-q5fj-fix/
---
{% raw %}
# next GHSA-8h8q-6873-q5fj fix: upgrade to 16.2.5

Next.js Vulnerable to Denial of Service with Server Components. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a…

## What GHSA-8h8q-6873-q5fj is

Next.js Vulnerable to Denial of Service with Server Components.

Source: GitHub Advisory Database GHSA-8h8q-6873-q5fj, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 13.0.0 up to (not including) 15.5.16 are affected; 15.5.16 fixes it.

Versions from 16.0.0 up to (not including) 16.2.5 are affected; 16.2.5 fixes it.

## How to fix it with npm

- If next is a direct dependency: npm install next@16.2.5 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls next
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "next": "16.2.5" }, then run npm install.
- Run npm audit again; GHSA-8h8q-6873-q5fj should no longer be listed.

## Will the upgrade break my code?

For the 13.x line the fix is in a new major version (15.5.16), so APIs may have changed. Read the next changelog between your version and the fixed one before merging, and expect code changes.

## References

- <https://github.com/facebook/react/security/advisories/GHSA-rv78-f8rc-xrxh>
- <https://github.com/vercel/next.js/security/advisories/GHSA-8h8q-6873-q5fj>
- <https://github.com/vitejs/vite-plugin-react/security/advisories/GHSA-w94c-4vhp-22gx>
- <https://nvd.nist.gov/vuln/detail/CVE-2026-23870>
- <https://github.com/vercel/next.js>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=next-ghsa-8h8q-6873-q5fj-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [next GHSA-8h8q-6873-q5fj fix: upgrade to 16.2.5](https://4eok.185.8.106.224.sslip.io/g/o108-next-ghsa-8h8q-6873-q5fj-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [next GHSA-673q-mjm6-r5xr fix: upgrade to 16.4.1](/patchpilot-audit-action/fixes/next-ghsa-673q-mjm6-r5xr-fix/)
- [next GHSA-9qr9-h5gf-34mp fix: upgrade to 16.0.7](/patchpilot-audit-action/fixes/next-ghsa-9qr9-h5gf-34mp-fix/)
- [next GHSA-5vj8-3v2h-h38v fix: upgrade to 5.1.0](/patchpilot-audit-action/fixes/next-ghsa-5vj8-3v2h-h38v-fix/)
- [next GHSA-h25m-26qc-wcjf fix: upgrade to 16.1.5](/patchpilot-audit-action/fixes/next-ghsa-h25m-26qc-wcjf-fix/)
- [next GHSA-5j59-xgg2-r9c4 fix: upgrade to 16.1.0-canary.19](/patchpilot-audit-action/fixes/next-ghsa-5j59-xgg2-r9c4-fix/)
- [next GHSA-2xp9-vwfh-vxw4 fix: upgrade to 16.3.3](/patchpilot-audit-action/fixes/next-ghsa-2xp9-vwfh-vxw4-fix/)
- [node-forge CVE-2022-24771 fix: upgrade to 1.3.0](/patchpilot-audit-action/fixes/node-forge-cve-2022-24771-fix/)
- [node-forge CVE-2022-24773 fix: upgrade to 1.3.0](/patchpilot-audit-action/fixes/node-forge-cve-2022-24773-fix/)
- [node-forge CVE-2025-12816 fix: upgrade to 1.3.2](/patchpilot-audit-action/fixes/node-forge-cve-2025-12816-fix/)
- [next GHSA-2464-fhr4-w9xw fix: upgrade to 16.4.1](/patchpilot-audit-action/fixes/next-ghsa-2464-fhr4-w9xw-fix/)
- [node-forge CVE-2025-66030 fix: upgrade to 1.3.2](/patchpilot-audit-action/fixes/node-forge-cve-2025-66030-fix/)
- [next CVE-2026-94544 fix: upgrade to 16.3.8](/patchpilot-audit-action/fixes/next-cve-2026-94544-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
