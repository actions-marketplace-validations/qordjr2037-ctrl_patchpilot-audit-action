---
title: "next GHSA-5j59-xgg2-r9c4 fix: upgrade to 16.1.0-canary.19"
description: "Next has a Denial of Service with Server Components - Incomplete Fix Follow-Up. Affected versions, the fixed version, the npm commands to upgrade, and…"
permalink: /fixes/next-ghsa-5j59-xgg2-r9c4-fix/
---
{% raw %}
# next GHSA-5j59-xgg2-r9c4 fix: upgrade to 16.1.0-canary.19

Next has a Denial of Service with Server Components - Incomplete Fix Follow-Up. Affected versions, the fixed version, the npm commands to upgrade, and…

## What GHSA-5j59-xgg2-r9c4 is

Next has a Denial of Service with Server Components - Incomplete Fix Follow-Up.

Source: GitHub Advisory Database GHSA-5j59-xgg2-r9c4, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 13.3.1-canary.0 up to (not including) 14.2.35 are affected; 14.2.35 fixes it.

Versions from 15.0.6 up to (not including) 15.0.7 are affected; 15.0.7 fixes it.

Versions from 15.1.10 up to (not including) 15.1.11 are affected; 15.1.11 fixes it.

Versions from 15.2.7 up to (not including) 15.2.8 are affected; 15.2.8 fixes it.

Versions from 15.3.7 up to (not including) 15.3.8 are affected; 15.3.8 fixes it.

Versions from 15.4.9 up to (not including) 15.4.10 are affected; 15.4.10 fixes it.

Versions from 15.5.8 up to (not including) 15.5.9 are affected; 15.5.9 fixes it.

Versions from 15.6.0-canary.59 up to (not including) 15.6.0-canary.60 are affected; 15.6.0-canary.60 fixes it.

Versions from 16.0.9 up to (not including) 16.0.10 are affected; 16.0.10 fixes it.

Versions from 16.1.0-canary.17 up to (not including) 16.1.0-canary.19 are affected; 16.1.0-canary.19 fixes it.

## How to fix it with npm

- If next is a direct dependency: npm install next@16.1.0-canary.19 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls next
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "next": "16.1.0-canary.19" }, then run npm install.
- Run npm audit again; GHSA-5j59-xgg2-r9c4 should no longer be listed.

## Will the upgrade break my code?

For the 13.x line the fix is in a new major version (14.2.35), so APIs may have changed. Read the next changelog between your version and the fixed one before merging, and expect code changes.

## References

- <https://github.com/vercel/next.js/security/advisories/GHSA-5j59-xgg2-r9c4>
- <https://nvd.nist.gov/vuln/detail/CVE-2025-67779>
- <https://github.com/vercel/next.js>
- <https://nextjs.org/blog/security-update-2025-12-11>
- <https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=next-ghsa-5j59-xgg2-r9c4-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [next GHSA-5j59-xgg2-r9c4 fix: upgrade to 16.1.0-canary.19](https://4eok.185.8.106.224.sslip.io/g/o108-next-ghsa-5j59-xgg2-r9c4-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
