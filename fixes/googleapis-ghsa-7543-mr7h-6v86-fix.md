---
title: "googleapis GHSA-7543-mr7h-6v86 fix: upgrade to 39.1.0"
description: "Improper Authorization in googleapis. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/googleapis-ghsa-7543-mr7h-6v86-fix/
---
{% raw %}
# googleapis GHSA-7543-mr7h-6v86 fix: upgrade to 39.1.0

Improper Authorization in googleapis. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-7543-mr7h-6v86 is

Improper Authorization in googleapis.

Versions of googleapis prior to 39.1.0 are vulnerable to Improper Authorization. Setting credentials to one client may apply to all clients which may cause requests to be sent with the incorrect credentials.

Upgrade to version 39.1.0.

Source: GitHub Advisory Database GHSA-7543-mr7h-6v86, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 39.1.0 are affected; 39.1.0 fixes it.

## How to fix it with npm

- If googleapis is a direct dependency: npm install googleapis@39.1.0
- See every copy in your tree: npm ls googleapis
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "googleapis": "39.1.0" }, then run npm install.
- Run npm audit again; GHSA-7543-mr7h-6v86 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 39, reaching 39.1.0 is a major upgrade and may need code changes.

## References

- <https://github.com/googleapis/google-api-nodejs-client/issues/1594>
- <https://github.com/googleapis/google-api-nodejs-client>
- <https://www.npmjs.com/advisories/791>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=googleapis-ghsa-7543-mr7h-6v86-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [googleapis GHSA-7543-mr7h-6v86 fix: upgrade to 39.1.0](https://4eok.185.8.106.224.sslip.io/g/o108-googleapis-ghsa-7543-mr7h-6v86-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
