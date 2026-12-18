---
title: "next GHSA-h25m-26qc-wcjf fix: upgrade to 16.1.5"
description: "Next.js HTTP request deserialization can lead to DoS when using insecure React Server Components. Affected versions, the fixed version, the npm commands to…"
permalink: /fixes/next-ghsa-h25m-26qc-wcjf-fix/
---
{% raw %}
# next GHSA-h25m-26qc-wcjf fix: upgrade to 16.1.5

Next.js HTTP request deserialization can lead to DoS when using insecure React Server Components. Affected versions, the fixed version, the npm commands to…

## What GHSA-h25m-26qc-wcjf is

Next.js HTTP request deserialization can lead to DoS when using insecure React Server Components.

A vulnerability affects certain React Server Components packages for versions 19.0.x, 19.1.x, and 19.2.x and frameworks that use the affected packages, including Next.js 13.x, 14.x, 15.x, and 16.x using the App Router. The issue is tracked upstream as CVE-2026-23864.

A specially crafted HTTP request can be sent to any App Router Server Function endpoint that, when deserialized, may trigger excessive CPU usage, out-of-memory exceptions, or server crashes. This can result in denial of service in unpatched environments.

Source: GitHub Advisory Database GHSA-h25m-26qc-wcjf, licensed CC-BY 4.0.

## Affected versions and the fixed version

- Versions from 13.0.0 up to (not including) 15.0.8 are affected; 15.0.8 fixes it.
- Versions from 15.1.1-canary.0 up to (not including) 15.1.12 are affected; 15.1.12 fixes it.
- Versions from 15.2.0-canary.0 up to (not including) 15.2.9 are affected; 15.2.9 fixes it.
- Versions from 15.3.0-canary.0 up to (not including) 15.3.9 are affected; 15.3.9 fixes it.
- Versions from 15.4.0-canary.0 up to (not including) 15.4.11 are affected; 15.4.11 fixes it.
- Versions from 15.5.1-canary.0 up to (not including) 15.5.10 are affected; 15.5.10 fixes it.
- Versions from 15.6.0-canary.0 up to (not including) 15.6.0-canary.61 are affected; 15.6.0-canary.61 fixes it.
- Versions from 16.0.0-beta.0 up to (not including) 16.0.11 are affected; 16.0.11 fixes it.
- Versions from 16.1.0-canary.0 up to (not including) 16.1.5 are affected; 16.1.5 fixes it.

## How to fix it with npm

- If next is a direct dependency: npm install next@16.1.5 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls next
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "next": "16.1.5" }, then run npm install.
- Run npm audit again; GHSA-h25m-26qc-wcjf should no longer be listed.

## Will the upgrade break my code?

For the 13.x line the fix is in a new major version (15.0.8), so APIs may have changed. Read the next changelog between your version and the fixed one before merging, and expect code changes.

## References

- <https://github.com/facebook/react/security/advisories/GHSA-83fc-fqcc-2hmg>
- <https://github.com/vercel/next.js/security/advisories/GHSA-h25m-26qc-wcjf>
- <https://nvd.nist.gov/vuln/detail/CVE-2026-23864>
- <https://github.com/vercel/next.js>
- <https://vercel.com/changelog/summary-of-cve-2026-23864>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=next-ghsa-h25m-26qc-wcjf-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [next GHSA-h25m-26qc-wcjf fix: upgrade to 16.1.5](https://4eok.185.8.106.224.sslip.io/g/o108-next-ghsa-h25m-26qc-wcjf-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.

Which of your advisories are safe to fix and which need a breaking upgrade: paste `npm audit --json` into the [free audit summary](/patchpilot-audit-action/audit-report/).
## Related npm advisory fixes

- [next GHSA-9qr9-h5gf-34mp fix: upgrade to 16.0.7](/patchpilot-audit-action/fixes/next-ghsa-9qr9-h5gf-34mp-fix/)
- [next GHSA-8h8q-6873-q5fj fix: upgrade to 16.2.5](/patchpilot-audit-action/fixes/next-ghsa-8h8q-6873-q5fj-fix/)
- [next GHSA-673q-mjm6-r5xr fix: upgrade to 16.4.1](/patchpilot-audit-action/fixes/next-ghsa-673q-mjm6-r5xr-fix/)
- [next GHSA-5vj8-3v2h-h38v fix: upgrade to 5.1.0](/patchpilot-audit-action/fixes/next-ghsa-5vj8-3v2h-h38v-fix/)
- [next GHSA-5j59-xgg2-r9c4 fix: upgrade to 16.1.0-canary.19](/patchpilot-audit-action/fixes/next-ghsa-5j59-xgg2-r9c4-fix/)
- [next GHSA-2xp9-vwfh-vxw4 fix: upgrade to 16.3.3](/patchpilot-audit-action/fixes/next-ghsa-2xp9-vwfh-vxw4-fix/)
- [node-forge CVE-2022-24771 fix: upgrade to 1.3.0](/patchpilot-audit-action/fixes/node-forge-cve-2022-24771-fix/)
- [node-forge CVE-2022-24773 fix: upgrade to 1.3.0](/patchpilot-audit-action/fixes/node-forge-cve-2022-24773-fix/)
- [node-forge CVE-2025-12816 fix: upgrade to 1.3.2](/patchpilot-audit-action/fixes/node-forge-cve-2025-12816-fix/)
- [node-forge CVE-2025-66030 fix: upgrade to 1.3.2](/patchpilot-audit-action/fixes/node-forge-cve-2025-66030-fix/)
- [node-forge CVE-2025-66031 fix: upgrade to 1.3.2](/patchpilot-audit-action/fixes/node-forge-cve-2025-66031-fix/)
- [node-forge CVE-2026-118774 fix: upgrade to 1.4.1](/patchpilot-audit-action/fixes/node-forge-cve-2026-118774-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
