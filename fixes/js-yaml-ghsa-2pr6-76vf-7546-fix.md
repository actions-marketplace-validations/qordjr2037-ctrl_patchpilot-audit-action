---
title: "js-yaml GHSA-2pr6-76vf-7546 fix: upgrade to 3.13.0"
description: "Denial of Service in js-yaml. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/js-yaml-ghsa-2pr6-76vf-7546-fix/
---
{% raw %}
# js-yaml GHSA-2pr6-76vf-7546 fix: upgrade to 3.13.0

Denial of Service in js-yaml. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-2pr6-76vf-7546 is

Denial of Service in js-yaml.

Source: GitHub Advisory Database GHSA-2pr6-76vf-7546, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 3.13.0 are affected; 3.13.0 fixes it.

## How to fix it with npm

- If js-yaml is a direct dependency: npm install js-yaml@3.13.0
- See every copy in your tree: npm ls js-yaml
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "js-yaml": "3.13.0" }, then run npm install.
- Run npm audit again; GHSA-2pr6-76vf-7546 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 3, reaching 3.13.0 is a major upgrade and may need code changes.

## References

- <https://github.com/nodeca/js-yaml/issues/475>
- <https://github.com/nodeca/js-yaml/commit/a567ef3c6e61eb319f0bfc2671d91061afb01235>
- <https://snyk.io/vuln/SNYK-JS-JSYAML-173999>
- <https://www.npmjs.com/advisories/788>
- <https://www.npmjs.com/advisories/788/versions>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=js-yaml-ghsa-2pr6-76vf-7546-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [js-yaml GHSA-2pr6-76vf-7546 fix: upgrade to 3.13.0](https://4eok.185.8.106.224.sslip.io/g/o108-js-yaml-ghsa-2pr6-76vf-7546-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
