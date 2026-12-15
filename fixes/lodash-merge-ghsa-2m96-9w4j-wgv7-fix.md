---
title: "lodash.merge GHSA-2m96-9w4j-wgv7 fix: upgrade to 4.6.1"
description: "Prototype Pollution in lodash.merge. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/lodash-merge-ghsa-2m96-9w4j-wgv7-fix/
---
{% raw %}
# lodash.merge GHSA-2m96-9w4j-wgv7 fix: upgrade to 4.6.1

Prototype Pollution in lodash.merge. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-2m96-9w4j-wgv7 is

Prototype Pollution in lodash.merge.

Source: GitHub Advisory Database GHSA-2m96-9w4j-wgv7, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 4.6.1 are affected; 4.6.1 fixes it.

## How to fix it with npm

- If lodash.merge is a direct dependency: npm install lodash.merge@4.6.1
- See every copy in your tree: npm ls lodash.merge
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "lodash.merge": "4.6.1" }, then run npm install.
- Run npm audit again; GHSA-2m96-9w4j-wgv7 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 4, reaching 4.6.1 is a major upgrade and may need code changes.

## References

- <https://www.npmjs.com/advisories/1067>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=lodash-merge-ghsa-2m96-9w4j-wgv7-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [lodash.merge GHSA-2m96-9w4j-wgv7 fix: upgrade to 4.6.1](https://4eok.185.8.106.224.sslip.io/g/o108-lodash-merge-ghsa-2m96-9w4j-wgv7-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
