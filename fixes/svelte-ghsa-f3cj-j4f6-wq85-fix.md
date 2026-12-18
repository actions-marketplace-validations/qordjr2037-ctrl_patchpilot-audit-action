---
sitemap: false
noindex: true
title: "svelte GHSA-f3cj-j4f6-wq85 fix: upgrade to 5.55.7"
description: "Svelte: SSR XSS via Insecure Promise Serialization in hydratable. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is…"
permalink: /fixes/svelte-ghsa-f3cj-j4f6-wq85-fix/
---
{% raw %}
# svelte GHSA-f3cj-j4f6-wq85 fix: upgrade to 5.55.7

Svelte: SSR XSS via Insecure Promise Serialization in hydratable. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is…

## What GHSA-f3cj-j4f6-wq85 is

Svelte: SSR XSS via Insecure Promise Serialization in hydratable.

Contents of hydratable promises were not properly stringified, potentially leading to an XSS exploit. You are vulnerable if all of the following is true: - you are using hydratable (an experimental feature at the time of this report) - you are passing attacker-controlled input such that a synchronous value is hydrated, then a promise value, e.g. hydratable('someKey', () => [synchronousValue,…

Source: GitHub Advisory Database GHSA-f3cj-j4f6-wq85, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 5.46.0 up to (not including) 5.55.7 are affected; 5.55.7 fixes it.

## How to fix it with npm

- If svelte is a direct dependency: npm install svelte@5.55.7
- See every copy in your tree: npm ls svelte
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "svelte": "5.55.7" }, then run npm install.
- Run npm audit again; GHSA-f3cj-j4f6-wq85 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/sveltejs/svelte/security/advisories/GHSA-f3cj-j4f6-wq85>
- <https://github.com/sveltejs/svelte/commit/a16ebc67bbcf8f708360195687e1b2719463e1a4>
- <https://github.com/sveltejs/svelte>
- <http://github.com/sveltejs/svelte/releases/tag/svelte%405.55.7>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=svelte-ghsa-f3cj-j4f6-wq85-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [svelte GHSA-f3cj-j4f6-wq85 fix: upgrade to 5.55.7](https://4eok.185.8.106.224.sslip.io/g/o108-svelte-ghsa-f3cj-j4f6-wq85-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [svelte CVE-2026-42567 fix: upgrade to 5.55.7](/patchpilot-audit-action/fixes/svelte-cve-2026-42567-fix/)
- [svelte GHSA-gw32-9rmw-qwww fix: upgrade to 3.59.2](/patchpilot-audit-action/fixes/svelte-ghsa-gw32-9rmw-qwww-fix/)
- [svelte CVE-2026-27125 fix: upgrade to 5.51.5](/patchpilot-audit-action/fixes/svelte-cve-2026-27125-fix/)
- [svelte CVE-2026-27121 fix: upgrade to 5.51.5](/patchpilot-audit-action/fixes/svelte-cve-2026-27121-fix/)
- [svelte CVE-2026-27119 fix: upgrade to 5.51.5](/patchpilot-audit-action/fixes/svelte-cve-2026-27119-fix/)
- [svelte CVE-2025-15265 fix: upgrade to 5.46.4](/patchpilot-audit-action/fixes/svelte-cve-2025-15265-fix/)
- [@sveltejs/kit CVE-2023-29003 fix: upgrade to 1.15.1](/patchpilot-audit-action/fixes/sveltejs-kit-cve-2023-29003-fix/)
- [@sveltejs/kit CVE-2023-29008 fix: upgrade to 1.15.2](/patchpilot-audit-action/fixes/sveltejs-kit-cve-2023-29008-fix/)
- [@sveltejs/kit CVE-2024-23641 fix: upgrade to 2.4.3](/patchpilot-audit-action/fixes/sveltejs-kit-cve-2024-23641-fix/)
- [@sveltejs/kit CVE-2025-32388 fix: upgrade to 2.20.6](/patchpilot-audit-action/fixes/sveltejs-kit-cve-2025-32388-fix/)
- [@sveltejs/kit CVE-2025-67647 fix: upgrade to 2.49.5](/patchpilot-audit-action/fixes/sveltejs-kit-cve-2025-67647-fix/)
- [svelte CVE-2024-45047 fix: upgrade to 4.2.19](/patchpilot-audit-action/fixes/svelte-cve-2024-45047-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
