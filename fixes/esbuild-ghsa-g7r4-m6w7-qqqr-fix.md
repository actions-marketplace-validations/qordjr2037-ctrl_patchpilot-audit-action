---
title: "esbuild GHSA-g7r4-m6w7-qqqr fix: upgrade to 0.28.1"
description: "esbuild allows arbitrary file read when running the development server on Windows. Affected versions, the fixed version, the npm commands to upgrade, and…"
permalink: /fixes/esbuild-ghsa-g7r4-m6w7-qqqr-fix/
---
{% raw %}
# esbuild GHSA-g7r4-m6w7-qqqr fix: upgrade to 0.28.1

esbuild allows arbitrary file read when running the development server on Windows. Affected versions, the fixed version, the npm commands to upgrade, and…

## What GHSA-g7r4-m6w7-qqqr is

esbuild allows arbitrary file read when running the development server on Windows.

The development server contains a path traversal vulnerability on Windows when serving files from servedir.

Due to the use of path.Clean() (which only normalizes forward-slash / separators) instead of a Windows-aware path normalization function, it is possible to craft requests using backslashes (\) that bypass the intended directory containment logic. An attacker can escape the configured servedir root and access arbitrary files on the filesystem. This issue affects Windows environments only.

Source: GitHub Advisory Database GHSA-g7r4-m6w7-qqqr, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 0.27.3 up to (not including) 0.28.1 are affected; 0.28.1 fixes it.

## How to fix it with npm

- If esbuild is a direct dependency: npm install esbuild@0.28.1
- See every copy in your tree: npm ls esbuild
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "esbuild": "0.28.1" }, then run npm install.
- Run npm audit again; GHSA-g7r4-m6w7-qqqr should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/evanw/esbuild/security/advisories/GHSA-g7r4-m6w7-qqqr>
- <https://github.com/evanw/esbuild>
- <https://github.com/evanw/esbuild/releases/tag/v0.28.1>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=esbuild-ghsa-g7r4-m6w7-qqqr-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [esbuild GHSA-g7r4-m6w7-qqqr fix: upgrade to 0.28.1](https://4eok.185.8.106.224.sslip.io/g/o108-esbuild-ghsa-g7r4-m6w7-qqqr-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
