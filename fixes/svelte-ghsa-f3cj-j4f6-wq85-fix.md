---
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
{% endraw %}
