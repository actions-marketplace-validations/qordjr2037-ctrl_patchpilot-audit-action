---
title: "handlebars GHSA-g9r4-xpmj-mj65 fix: upgrade to 4.5.3"
description: "Prototype Pollution in handlebars. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/handlebars-ghsa-g9r4-xpmj-mj65-fix/
---
{% raw %}
# handlebars GHSA-g9r4-xpmj-mj65 fix: upgrade to 4.5.3

Prototype Pollution in handlebars. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-g9r4-xpmj-mj65 is

Prototype Pollution in handlebars.

Versions of handlebars prior to 3.0.8 or 4.5.3 are vulnerable to prototype pollution. It is possible to add or modify properties to the Object prototype through a malicious template. This may allow attackers to crash the application or execute Arbitrary Code in specific conditions.

Upgrade to version 3.0.8, 4.5.3 or later.

Source: GitHub Advisory Database GHSA-g9r4-xpmj-mj65, licensed CC-BY 4.0.

## Affected versions and the fixed version

- Versions before 3.0.8 are affected; 3.0.8 fixes it.
- Versions from 4.0.0 up to (not including) 4.5.3 are affected; 4.5.3 fixes it.

## How to fix it with npm

- If handlebars is a direct dependency: npm install handlebars@4.5.3 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls handlebars
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "handlebars": "4.5.3" }, then run npm install.
- Run npm audit again; GHSA-g9r4-xpmj-mj65 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 3, reaching 3.0.8 is a major upgrade and may need code changes.

## References

- <https://www.npmjs.com/advisories/1325>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=handlebars-ghsa-g9r4-xpmj-mj65-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [handlebars GHSA-g9r4-xpmj-mj65 fix: upgrade to 4.5.3](https://4eok.185.8.106.224.sslip.io/g/o108-handlebars-ghsa-g9r4-xpmj-mj65-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
