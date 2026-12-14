---
title: "js-yaml GHSA-8j8c-7jfh-h6hx fix: upgrade to 3.13.1"
description: "Code Injection in js-yaml. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/js-yaml-ghsa-8j8c-7jfh-h6hx-fix/
---
{% raw %}
# js-yaml GHSA-8j8c-7jfh-h6hx fix: upgrade to 3.13.1

Code Injection in js-yaml. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-8j8c-7jfh-h6hx is

Code Injection in js-yaml.

Source: GitHub Advisory Database GHSA-8j8c-7jfh-h6hx, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 3.13.1 are affected; 3.13.1 fixes it.

## How to fix it with npm

- If js-yaml is a direct dependency: npm install js-yaml@3.13.1
- See every copy in your tree: npm ls js-yaml
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "js-yaml": "3.13.1" }, then run npm install.
- Run npm audit again; GHSA-8j8c-7jfh-h6hx should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 3, reaching 3.13.1 is a major upgrade and may need code changes.

## References

- <https://github.com/nodeca/js-yaml/pull/480>
- <https://github.com/nodeca/js-yaml/pull/480/commits/e18afbf1edcafb7add2c4c7b22abc8d6ebc2fa61>
- <https://www.npmjs.com/advisories/813>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=js-yaml-ghsa-8j8c-7jfh-h6hx-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [js-yaml GHSA-8j8c-7jfh-h6hx fix: upgrade to 3.13.1](https://4eok.185.8.106.224.sslip.io/g/o108-js-yaml-ghsa-8j8c-7jfh-h6hx-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
