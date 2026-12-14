---
title: "handlebars GHSA-442j-39wm-28r2 fix: upgrade to 4.7.9"
description: "Handlebars.js has a Property Access Validation Bypass in container.lookup. Affected versions, the fixed version, the npm commands to upgrade, and whether…"
permalink: /fixes/handlebars-ghsa-442j-39wm-28r2-fix/
---
{% raw %}
# handlebars GHSA-442j-39wm-28r2 fix: upgrade to 4.7.9

Handlebars.js has a Property Access Validation Bypass in container.lookup. Affected versions, the fixed version, the npm commands to upgrade, and whether…

## What GHSA-442j-39wm-28r2 is

Handlebars.js has a Property Access Validation Bypass in container.lookup.

Source: GitHub Advisory Database GHSA-442j-39wm-28r2, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 4.0.0 up to (not including) 4.7.9 are affected; 4.7.9 fixes it.

## How to fix it with npm

- If handlebars is a direct dependency: npm install handlebars@4.7.9
- See every copy in your tree: npm ls handlebars
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "handlebars": "4.7.9" }, then run npm install.
- Run npm audit again; GHSA-442j-39wm-28r2 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/handlebars-lang/handlebars.js/security/advisories/GHSA-442j-39wm-28r2>
- <https://github.com/handlebars-lang/handlebars.js/commit/68d8df5a88e0a26fe9e6084c5c6aaebe67b07da2>
- <https://github.com/handlebars-lang/handlebars.js>
- <https://github.com/handlebars-lang/handlebars.js/releases/tag/v4.7.9>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=handlebars-ghsa-442j-39wm-28r2-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [handlebars GHSA-442j-39wm-28r2 fix: upgrade to 4.7.9](https://4eok.185.8.106.224.sslip.io/g/o108-handlebars-ghsa-442j-39wm-28r2-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
