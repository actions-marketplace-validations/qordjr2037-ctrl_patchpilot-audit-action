---
title: "svelte GHSA-gw32-9rmw-qwww fix: upgrade to 3.59.2"
description: "svelte is vulnerable to XSS with textarea bind:value. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking…"
permalink: /fixes/svelte-ghsa-gw32-9rmw-qwww-fix/
---
{% raw %}
# svelte GHSA-gw32-9rmw-qwww fix: upgrade to 3.59.2

svelte is vulnerable to XSS with textarea bind:value. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking…

## What GHSA-gw32-9rmw-qwww is

svelte is vulnerable to XSS with textarea bind:value.

A server-side rendered <textarea> with two-way bound value does not have its value correctly escaped in the rendered HTML.

In SSR, <textarea bind:value={...}> does not have its value escaped when it is rendered into the HTML as <textarea>...</textarea>.

Source: GitHub Advisory Database GHSA-gw32-9rmw-qwww, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 3.0.0 up to (not including) 3.59.2 are affected; 3.59.2 fixes it.

## How to fix it with npm

- If svelte is a direct dependency: npm install svelte@3.59.2
- See every copy in your tree: npm ls svelte
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "svelte": "3.59.2" }, then run npm install.
- Run npm audit again; GHSA-gw32-9rmw-qwww should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/sveltejs/svelte/security/advisories/GHSA-gw32-9rmw-qwww>
- <https://github.com/sveltejs/svelte/commit/a31dec5eb30978cff7ff4d77f4bf316841f711bc>
- <https://github.com/sveltejs/svelte>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=svelte-ghsa-gw32-9rmw-qwww-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [svelte GHSA-gw32-9rmw-qwww fix: upgrade to 3.59.2](https://4eok.185.8.106.224.sslip.io/g/o108-svelte-ghsa-gw32-9rmw-qwww-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
