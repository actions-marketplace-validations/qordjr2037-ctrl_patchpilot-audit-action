---
title: "node-red GHSA-5g6j-8hv4-vfgj fix: upgrade to 0.18.6"
description: "Cross-Site Scripting in node-red. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/node-red-ghsa-5g6j-8hv4-vfgj-fix/
---
{% raw %}
# node-red GHSA-5g6j-8hv4-vfgj fix: upgrade to 0.18.6

Cross-Site Scripting in node-red. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-5g6j-8hv4-vfgj is

Cross-Site Scripting in node-red.

Versions of node-red prior to 0.18.6 are vulnerable to Cross-Site Scripting (XSS). The package fails to sanitize the name field in new items, allowing attackers to execute arbitrary JavaScript in the victim's browser.

Upgrade to version 0.18.6 or later.

Source: GitHub Advisory Database GHSA-5g6j-8hv4-vfgj, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 0.18.6 are affected; 0.18.6 fixes it.

## How to fix it with npm

- If node-red is a direct dependency: npm install node-red@0.18.6
- See every copy in your tree: npm ls node-red
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "node-red": "0.18.6" }, then run npm install.
- Run npm audit again; GHSA-5g6j-8hv4-vfgj should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://hackerone.com/reports/349146>
- <https://www.npmjs.com/advisories/993>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=node-red-ghsa-5g6j-8hv4-vfgj-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [node-red GHSA-5g6j-8hv4-vfgj fix: upgrade to 0.18.6](https://4eok.185.8.106.224.sslip.io/g/o108-node-red-ghsa-5g6j-8hv4-vfgj-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
