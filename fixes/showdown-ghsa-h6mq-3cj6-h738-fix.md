---
title: "showdown GHSA-h6mq-3cj6-h738 fix: upgrade to 1.9.1"
description: "Reverse Tabnabbing in showdown. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/showdown-ghsa-h6mq-3cj6-h738-fix/
---
{% raw %}
# showdown GHSA-h6mq-3cj6-h738 fix: upgrade to 1.9.1

Reverse Tabnabbing in showdown. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-h6mq-3cj6-h738 is

Reverse Tabnabbing in showdown.

Versions of showdown prior to 1.9.1 are vulnerable to Reverse Tabnabbing. The package uses target='_blank' in anchor tags, allowing attackers to access window.opener for the original page when opening links. This is commonly used for phishing attacks.

Upgrade to version 1.9.1 or later.

Source: GitHub Advisory Database GHSA-h6mq-3cj6-h738, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 1.9.1 are affected; 1.9.1 fixes it.

## How to fix it with npm

- If showdown is a direct dependency: npm install showdown@1.9.1
- See every copy in your tree: npm ls showdown
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "showdown": "1.9.1" }, then run npm install.
- Run npm audit again; GHSA-h6mq-3cj6-h738 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 1, reaching 1.9.1 is a major upgrade and may need code changes.

## References

- <https://github.com/showdownjs/showdown/pull/670>
- <https://github.com/showdownjs/showdown/commit/1cd281f0643ef613dc1d36847d4c6cbb22501d91>
- <https://github.com/showdownjs/showdown>
- <https://snyk.io/vuln/SNYK-JS-SHOWDOWN-469487>
- <https://www.npmjs.com/advisories/1302>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=showdown-ghsa-h6mq-3cj6-h738-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [showdown GHSA-h6mq-3cj6-h738 fix: upgrade to 1.9.1](https://4eok.185.8.106.224.sslip.io/g/o108-showdown-ghsa-h6mq-3cj6-h738-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
