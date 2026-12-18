---
title: "next GHSA-9qr9-h5gf-34mp fix: upgrade to 16.0.7"
description: "Next.js is vulnerable to RCE in React flight protocol. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking…"
permalink: /fixes/next-ghsa-9qr9-h5gf-34mp-fix/
---
{% raw %}
# next GHSA-9qr9-h5gf-34mp fix: upgrade to 16.0.7

Next.js is vulnerable to RCE in React flight protocol. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking…

## What GHSA-9qr9-h5gf-34mp is

Next.js is vulnerable to RCE in React flight protocol.

A vulnerability affects certain React packages<sup>1</sup> for versions 19.0.0, 19.1.0, 19.1.1, and 19.2.0 and frameworks that use the affected packages, including Next.js 15.x and 16.x using the App Router. The issue is tracked upstream as CVE-2025-55182.

Fixed in: React: 19.0.1, 19.1.2, 19.2.1 Next.js: 15.0.5, 15.1.9, 15.2.6, 15.3.6, 15.4.8, 15.5.7, 16.0.7, 15.6.0-canary.58, 16.1.0-canary.12+

Source: GitHub Advisory Database GHSA-9qr9-h5gf-34mp, licensed CC-BY 4.0.

## Affected versions and the fixed version

- Versions from 14.3.0-canary.77 up to (not including) 15.0.5 are affected; 15.0.5 fixes it.
- Versions from 15.1.0-canary.0 up to (not including) 15.1.9 are affected; 15.1.9 fixes it.
- Versions from 15.2.0-canary.0 up to (not including) 15.2.6 are affected; 15.2.6 fixes it.
- Versions from 15.3.0-canary.0 up to (not including) 15.3.6 are affected; 15.3.6 fixes it.
- Versions from 15.4.0-canary.0 up to (not including) 15.4.8 are affected; 15.4.8 fixes it.
- Versions from 15.5.0-canary.0 up to (not including) 15.5.7 are affected; 15.5.7 fixes it.
- Versions from 16.0.0-canary.0 up to (not including) 16.0.7 are affected; 16.0.7 fixes it.

## How to fix it with npm

- If next is a direct dependency: npm install next@16.0.7 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls next
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "next": "16.0.7" }, then run npm install.
- Run npm audit again; GHSA-9qr9-h5gf-34mp should no longer be listed.

## Will the upgrade break my code?

For the 14.x line the fix is in a new major version (15.0.5), so APIs may have changed. Read the next changelog between your version and the fixed one before merging, and expect code changes.

## References

- <https://github.com/facebook/react/security/advisories/GHSA-fv66-9v8q-g76r>
- <https://github.com/vercel/next.js/security/advisories/GHSA-9qr9-h5gf-34mp>
- <https://github.com/vitejs/vite-plugin-react/security/advisories/GHSA-fmh4-wr37-44fp>
- <https://nvd.nist.gov/vuln/detail/CVE-2025-55182>
- <https://github.com/vercel/next.js>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=next-ghsa-9qr9-h5gf-34mp-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [next GHSA-9qr9-h5gf-34mp fix: upgrade to 16.0.7](https://4eok.185.8.106.224.sslip.io/g/o108-next-ghsa-9qr9-h5gf-34mp-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.

Which of your advisories are safe to fix and which need a breaking upgrade: paste `npm audit --json` into the [free audit summary](/patchpilot-audit-action/audit-report/).
## Related npm advisory fixes

- [next GHSA-8h8q-6873-q5fj fix: upgrade to 16.2.5](/patchpilot-audit-action/fixes/next-ghsa-8h8q-6873-q5fj-fix/)
- [next GHSA-h25m-26qc-wcjf fix: upgrade to 16.1.5](/patchpilot-audit-action/fixes/next-ghsa-h25m-26qc-wcjf-fix/)
- [next GHSA-673q-mjm6-r5xr fix: upgrade to 16.4.1](/patchpilot-audit-action/fixes/next-ghsa-673q-mjm6-r5xr-fix/)
- [next GHSA-5vj8-3v2h-h38v fix: upgrade to 5.1.0](/patchpilot-audit-action/fixes/next-ghsa-5vj8-3v2h-h38v-fix/)
- [next GHSA-5j59-xgg2-r9c4 fix: upgrade to 16.1.0-canary.19](/patchpilot-audit-action/fixes/next-ghsa-5j59-xgg2-r9c4-fix/)
- [next GHSA-2xp9-vwfh-vxw4 fix: upgrade to 16.3.3](/patchpilot-audit-action/fixes/next-ghsa-2xp9-vwfh-vxw4-fix/)
- [node-forge CVE-2022-24771 fix: upgrade to 1.3.0](/patchpilot-audit-action/fixes/node-forge-cve-2022-24771-fix/)
- [node-forge CVE-2022-24773 fix: upgrade to 1.3.0](/patchpilot-audit-action/fixes/node-forge-cve-2022-24773-fix/)
- [node-forge CVE-2025-12816 fix: upgrade to 1.3.2](/patchpilot-audit-action/fixes/node-forge-cve-2025-12816-fix/)
- [node-forge CVE-2025-66030 fix: upgrade to 1.3.2](/patchpilot-audit-action/fixes/node-forge-cve-2025-66030-fix/)
- [node-forge CVE-2025-66031 fix: upgrade to 1.3.2](/patchpilot-audit-action/fixes/node-forge-cve-2025-66031-fix/)
- [next GHSA-2464-fhr4-w9xw fix: upgrade to 16.4.1](/patchpilot-audit-action/fixes/next-ghsa-2464-fhr4-w9xw-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
