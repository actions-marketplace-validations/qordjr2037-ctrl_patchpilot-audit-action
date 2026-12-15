---
title: "@apollo/server GHSA-68jh-rf6x-836f fix: upgrade to 4.7.4"
description: "@apollo/server vulnerable to unsafe application of Content Security Policy via reused nonces. Affected versions, the fixed version, the npm commands to…"
permalink: /fixes/apollo-server-ghsa-68jh-rf6x-836f-fix/
---
{% raw %}
# @apollo/server GHSA-68jh-rf6x-836f fix: upgrade to 4.7.4

@apollo/server vulnerable to unsafe application of Content Security Policy via reused nonces. Affected versions, the fixed version, the npm commands to…

## What GHSA-68jh-rf6x-836f is

@apollo/server vulnerable to unsafe application of Content Security Policy via reused nonces.

Prior to version 4.7.1, there was no CSP implemented at all. However, the initial CSP implementation (4.7.1+) reused nonces. While this sufficiently resolved the issue w.r.t. scripts not running in Safari, it did not implement CSP in a safe or conventional way.

Source: GitHub Advisory Database GHSA-68jh-rf6x-836f, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 4.7.1 up to (not including) 4.7.4 are affected; 4.7.4 fixes it.

## How to fix it with npm

- If @apollo/server is a direct dependency: npm install @apollo/server@4.7.4
- See every copy in your tree: npm ls @apollo/server
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "@apollo/server": "4.7.4" }, then run npm install.
- Run npm audit again; GHSA-68jh-rf6x-836f should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/apollographql/apollo-server/security/advisories/GHSA-68jh-rf6x-836f>
- <https://github.com/apollographql/apollo-server/commit/0adaf80d1ee51d8c7e5fd863c04478536d15eb8c>
- <https://github.com/apollographql/apollo-server>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=apollo-server-ghsa-68jh-rf6x-836f-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [@apollo/server GHSA-68jh-rf6x-836f fix: upgrade to 4.7.4](https://4eok.185.8.106.224.sslip.io/g/o108-apollo-server-ghsa-68jh-rf6x-836f-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
