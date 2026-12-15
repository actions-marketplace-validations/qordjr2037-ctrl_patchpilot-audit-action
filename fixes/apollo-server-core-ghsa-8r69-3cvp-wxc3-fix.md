---
title: "apollo-server-core GHSA-8r69-3cvp-wxc3 fix: upgrade to 3.11.0"
description: "Batched HTTP requests may set incorrect `cache-control` response header. Affected versions, the fixed version, the npm commands to upgrade, and whether the…"
permalink: /fixes/apollo-server-core-ghsa-8r69-3cvp-wxc3-fix/
---
{% raw %}
# apollo-server-core GHSA-8r69-3cvp-wxc3 fix: upgrade to 3.11.0

Batched HTTP requests may set incorrect `cache-control` response header. Affected versions, the fixed version, the npm commands to upgrade, and whether the…

## What GHSA-8r69-3cvp-wxc3 is

Batched HTTP requests may set incorrect `cache-control` response header.

Apollo Server allows clients to send multiple operations in a single HTTP request. The results of these operations are returned in a single HTTP response, with a single set of headers. Apollo Client Web and Apollo Kotlin both have opt-in features to use batched requests.

Apollo Server has several features relating to caching. This advisory is about the ability to set the cache-control response header based on field- and operation-specific cache hints. (It is not about the "response cache plugin".) This header can be interpreted by a reverse proxy such as a CDN in front of your server, or by a browser.

Source: GitHub Advisory Database GHSA-8r69-3cvp-wxc3, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 3.0.0 up to (not including) 3.11.0 are affected; 3.11.0 fixes it.

## How to fix it with npm

- If apollo-server-core is a direct dependency: npm install apollo-server-core@3.11.0
- See every copy in your tree: npm ls apollo-server-core
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "apollo-server-core": "3.11.0" }, then run npm install.
- Run npm audit again; GHSA-8r69-3cvp-wxc3 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/apollographql/apollo-server/security/advisories/GHSA-8r69-3cvp-wxc3>
- <https://github.com/apollographql/apollo-server/commit/2a2d1e3b4bbb1f2802b09004444029bd1adb9c19>
- <https://github.com/apollographql/apollo-server/commit/69be2f75d05c7044086a869d915b965ada033850>
- <https://github.com/apollographql/apollo-server>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=apollo-server-core-ghsa-8r69-3cvp-wxc3-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [apollo-server-core GHSA-8r69-3cvp-wxc3 fix: upgrade to 3.11.0](https://4eok.185.8.106.224.sslip.io/g/o108-apollo-server-core-ghsa-8r69-3cvp-wxc3-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
