---
title: "marked GHSA-ch52-vgq2-943f fix: upgrade to 0.7.0"
description: "Regular Expression Denial of Service in marked. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major…"
permalink: /fixes/marked-ghsa-ch52-vgq2-943f-fix/
---
{% raw %}
# marked GHSA-ch52-vgq2-943f fix: upgrade to 0.7.0

Regular Expression Denial of Service in marked. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major…

## What GHSA-ch52-vgq2-943f is

Regular Expression Denial of Service in marked.

Affected versions of marked are vulnerable to Regular Expression Denial of Service (ReDoS). The _label subrule may significantly degrade parsing performance of malformed input.

Upgrade to version 0.7.0 or later.

Source: GitHub Advisory Database GHSA-ch52-vgq2-943f, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 0.4.0 up to (not including) 0.7.0 are affected; 0.7.0 fixes it.

## How to fix it with npm

- If marked is a direct dependency: npm install marked@0.7.0
- See every copy in your tree: npm ls marked
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "marked": "0.7.0" }, then run npm install.
- Run npm audit again; GHSA-ch52-vgq2-943f should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://www.npmjs.com/advisories/1076>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=marked-ghsa-ch52-vgq2-943f-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [marked GHSA-ch52-vgq2-943f fix: upgrade to 0.7.0](https://4eok.185.8.106.224.sslip.io/g/o108-marked-ghsa-ch52-vgq2-943f-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
