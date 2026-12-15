---
title: "next GHSA-2464-fhr4-w9xw fix: upgrade to 16.4.1"
description: "Next.js: Unauthenticated Remote Code Execution in Image Optimization API when SVG files are used. Affected versions, the fixed version, the npm commands to…"
permalink: /fixes/next-ghsa-2464-fhr4-w9xw-fix/
---
{% raw %}
# next GHSA-2464-fhr4-w9xw fix: upgrade to 16.4.1

Next.js: Unauthenticated Remote Code Execution in Image Optimization API when SVG files are used. Affected versions, the fixed version, the npm commands to…

## What GHSA-2464-fhr4-w9xw is

Next.js: Unauthenticated Remote Code Execution in Image Optimization API when SVG files are used.

Source: GitHub Advisory Database GHSA-2464-fhr4-w9xw, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 10.0.0 up to (not including) 15.5.28 are affected; 15.5.28 fixes it.

Versions from 16.0.0 up to (not including) 16.4.1 are affected; 16.4.1 fixes it.

## How to fix it with npm

- If next is a direct dependency: npm install next@16.4.1 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls next
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "next": "16.4.1" }, then run npm install.
- Run npm audit again; GHSA-2464-fhr4-w9xw should no longer be listed.

## Will the upgrade break my code?

For the 10.x line the fix is in a new major version (15.5.28), so APIs may have changed. Read the next changelog between your version and the fixed one before merging, and expect code changes.

## References

- <https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw>
- <https://nvd.nist.gov/vuln/detail/CVE-2026-96889>
- <https://github.com/vercel/next.js/commit/5e3b687b5edb868b064bdc058d768a7021e7f6ad>
- <https://github.com/vercel/next.js/commit/9571ec899f063df6533351bec390ccb2cc0af6a3>
- <https://github.com/vercel/next.js>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=next-ghsa-2464-fhr4-w9xw-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [next GHSA-2464-fhr4-w9xw fix: upgrade to 16.4.1](https://4eok.185.8.106.224.sslip.io/g/o108-next-ghsa-2464-fhr4-w9xw-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
