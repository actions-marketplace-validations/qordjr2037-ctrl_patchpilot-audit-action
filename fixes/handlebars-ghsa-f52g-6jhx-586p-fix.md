---
title: "handlebars GHSA-f52g-6jhx-586p fix: upgrade to 4.4.5"
description: "Denial of Service in handlebars. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/handlebars-ghsa-f52g-6jhx-586p-fix/
---
{% raw %}
# handlebars GHSA-f52g-6jhx-586p fix: upgrade to 4.4.5

Denial of Service in handlebars. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-f52g-6jhx-586p is

Denial of Service in handlebars.

Affected versions of handlebars are vulnerable to Denial of Service. The package's parser may be forced into an endless loop while processing specially-crafted templates. This may allow attackers to exhaust system resources leading to Denial of Service.

Upgrade to version 4.4.5 or later.

Source: GitHub Advisory Database GHSA-f52g-6jhx-586p, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 4.0.0 up to (not including) 4.4.5 are affected; 4.4.5 fixes it.

## How to fix it with npm

- If handlebars is a direct dependency: npm install handlebars@4.4.5
- See every copy in your tree: npm ls handlebars
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "handlebars": "4.4.5" }, then run npm install.
- Run npm audit again; GHSA-f52g-6jhx-586p should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://www.npmjs.com/advisories/1300>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=handlebars-ghsa-f52g-6jhx-586p-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [handlebars GHSA-f52g-6jhx-586p fix: upgrade to 4.4.5](https://4eok.185.8.106.224.sslip.io/g/o108-handlebars-ghsa-f52g-6jhx-586p-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
