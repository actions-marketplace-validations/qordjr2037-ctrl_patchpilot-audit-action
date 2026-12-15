---
title: "lodash.merge GHSA-h726-x36v-rx45 fix: upgrade to 4.6.2"
description: "Prototype Pollution in lodash.merge. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/lodash-merge-ghsa-h726-x36v-rx45-fix/
---
{% raw %}
# lodash.merge GHSA-h726-x36v-rx45 fix: upgrade to 4.6.2

Prototype Pollution in lodash.merge. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-h726-x36v-rx45 is

Prototype Pollution in lodash.merge.

Versions of lodash.merge before 4.6.2 are vulnerable to prototype pollution. The function merge may allow a malicious user to modify the prototype of Object via {constructor: {prototype: {...}}} causing the addition or modification of an existing property that will exist on all objects.

Update to version 4.6.2 or later.

Source: GitHub Advisory Database GHSA-h726-x36v-rx45, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 4.6.2 are affected; 4.6.2 fixes it.

## How to fix it with npm

- If lodash.merge is a direct dependency: npm install lodash.merge@4.6.2
- See every copy in your tree: npm ls lodash.merge
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "lodash.merge": "4.6.2" }, then run npm install.
- Run npm audit again; GHSA-h726-x36v-rx45 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 4, reaching 4.6.2 is a major upgrade and may need code changes.

## References

- <https://www.npmjs.com/advisories/1066>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=lodash-merge-ghsa-h726-x36v-rx45-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [lodash.merge GHSA-h726-x36v-rx45 fix: upgrade to 4.6.2](https://4eok.185.8.106.224.sslip.io/g/o108-lodash-merge-ghsa-h726-x36v-rx45-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
