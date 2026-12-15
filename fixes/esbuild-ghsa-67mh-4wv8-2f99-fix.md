---
title: "esbuild GHSA-67mh-4wv8-2f99 fix: upgrade to 0.25.0"
description: "esbuild enables any website to send any requests to the development server and read the response. Affected versions, the fixed version, the npm commands to…"
permalink: /fixes/esbuild-ghsa-67mh-4wv8-2f99-fix/
---
{% raw %}
# esbuild GHSA-67mh-4wv8-2f99 fix: upgrade to 0.25.0

esbuild enables any website to send any requests to the development server and read the response. Affected versions, the fixed version, the npm commands to…

## What GHSA-67mh-4wv8-2f99 is

esbuild enables any website to send any requests to the development server and read the response.

Source: GitHub Advisory Database GHSA-67mh-4wv8-2f99, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 0.25.0 are affected; 0.25.0 fixes it.

## How to fix it with npm

- If esbuild is a direct dependency: npm install esbuild@0.25.0
- See every copy in your tree: npm ls esbuild
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "esbuild": "0.25.0" }, then run npm install.
- Run npm audit again; GHSA-67mh-4wv8-2f99 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99>
- <https://github.com/evanw/esbuild/commit/de85afd65edec9ebc44a11e245fd9e9a2e99760d>
- <https://github.com/evanw/esbuild>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=esbuild-ghsa-67mh-4wv8-2f99-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [esbuild GHSA-67mh-4wv8-2f99 fix: upgrade to 0.25.0](https://4eok.185.8.106.224.sslip.io/g/o108-esbuild-ghsa-67mh-4wv8-2f99-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
