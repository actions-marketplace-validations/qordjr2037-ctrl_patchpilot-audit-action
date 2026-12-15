---
title: "sequelize GHSA-fw4p-36j9-rrj3 fix: upgrade to 4.44.4"
description: "Denial of Service in sequelize. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/sequelize-ghsa-fw4p-36j9-rrj3-fix/
---
{% raw %}
# sequelize GHSA-fw4p-36j9-rrj3 fix: upgrade to 4.44.4

Denial of Service in sequelize. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-fw4p-36j9-rrj3 is

Denial of Service in sequelize.

Versions of sequelize prior to 4.44.4 are vulnerable to Denial of Service (DoS). The SQLite dialect fails to catch a TypeError exception for the results variable. The results value may be undefined and trigger the error on a .map call. This may allow attackers to submit malicious input that forces the exception and crashes the Node process.

The following proof-of-concept crashes the Node process:

Source: GitHub Advisory Database GHSA-fw4p-36j9-rrj3, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 4.44.4 are affected; 4.44.4 fixes it.

## How to fix it with npm

- If sequelize is a direct dependency: npm install sequelize@4.44.4
- See every copy in your tree: npm ls sequelize
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "sequelize": "4.44.4" }, then run npm install.
- Run npm audit again; GHSA-fw4p-36j9-rrj3 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 4, reaching 4.44.4 is a major upgrade and may need code changes.

## References

- <https://github.com/sequelize/sequelize/pull/11877>
- <https://www.npmjs.com/advisories/1142>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=sequelize-ghsa-fw4p-36j9-rrj3-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [sequelize GHSA-fw4p-36j9-rrj3 fix: upgrade to 4.44.4](https://4eok.185.8.106.224.sslip.io/g/o108-sequelize-ghsa-fw4p-36j9-rrj3-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
