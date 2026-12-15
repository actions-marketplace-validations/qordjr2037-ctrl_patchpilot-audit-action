---
title: "loopback GHSA-8wgc-jjvv-cv6v fix: upgrade to 3.22.0"
description: "Improper Authorization in loopback. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/loopback-ghsa-8wgc-jjvv-cv6v-fix/
---
{% raw %}
# loopback GHSA-8wgc-jjvv-cv6v fix: upgrade to 3.22.0

Improper Authorization in loopback. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-8wgc-jjvv-cv6v is

Improper Authorization in loopback.

Vulnerable versions of loopback may allow attackers to create Authentication Tokens on behalf of other users due to Improper Authorization. If the AccessToken model is publicly exposed, an attacker can create Authorization Tokens for any user as long as they know the target's userId. This will allow the attacker to access the user's data and their privileges.

For loopback 2.x, upgrade to version 2.40.0 or later For loopback 3.x, upgrade to version 3.22.0 or later

Source: GitHub Advisory Database GHSA-8wgc-jjvv-cv6v, licensed CC-BY 4.0.

## Affected versions and the fixed version

- Versions before 2.40.0 are affected; 2.40.0 fixes it.
- Versions from 3.0.0 up to (not including) 3.22.0 are affected; 3.22.0 fixes it.

## How to fix it with npm

- If loopback is a direct dependency: npm install loopback@3.22.0 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls loopback
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "loopback": "3.22.0" }, then run npm install.
- Run npm audit again; GHSA-8wgc-jjvv-cv6v should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 2, reaching 2.40.0 is a major upgrade and may need code changes.

## References

- <https://github.com/strongloop/loopback>
- <https://loopback.io/doc/en/lb2/Security-advisory-08-08-2018.html]>
- <https://loopback.io/doc/en/lb3/Security-advisory-08-08-2018.html]>
- <https://www.npmjs.com/advisories/771>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=loopback-ghsa-8wgc-jjvv-cv6v-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [loopback GHSA-8wgc-jjvv-cv6v fix: upgrade to 3.22.0](https://4eok.185.8.106.224.sslip.io/g/o108-loopback-ghsa-8wgc-jjvv-cv6v-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
