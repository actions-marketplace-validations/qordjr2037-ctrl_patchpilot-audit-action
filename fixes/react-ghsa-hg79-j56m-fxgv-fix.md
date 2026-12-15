---
title: "react GHSA-hg79-j56m-fxgv fix: upgrade to 0.14.0"
description: "Cross-Site Scripting in react. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/react-ghsa-hg79-j56m-fxgv-fix/
---
{% raw %}
# react GHSA-hg79-j56m-fxgv fix: upgrade to 0.14.0

Cross-Site Scripting in react. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-hg79-j56m-fxgv is

Cross-Site Scripting in react.

Versions of react prior to 0.14.0 are vulnerable to Cross-Site Scripting (XSS). The package's createElement function fails to properly validate its input object, allowing attackers to execute arbitrary JavaScript in a victim's browser.

Upgrade to version 0.14.0 or later.

Source: GitHub Advisory Database GHSA-hg79-j56m-fxgv, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 0.0.1 up to (not including) 0.14.0 are affected; 0.14.0 fixes it.

## How to fix it with npm

- If react is a direct dependency: npm install react@0.14.0
- See every copy in your tree: npm ls react
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "react": "0.14.0" }, then run npm install.
- Run npm audit again; GHSA-hg79-j56m-fxgv should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/facebook/react>
- <https://reactjs.org/blog/2015/10/07/react-v0.14.html#notable-enhancements>
- <https://reactjs.org/blog/2019/10/22/react-release-channels.html#experimental-channel>
- <https://snyk.io/vuln/npm:react:20150318>
- <https://www.npmjs.com/advisories/1347>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=react-ghsa-hg79-j56m-fxgv-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [react GHSA-hg79-j56m-fxgv fix: upgrade to 0.14.0](https://4eok.185.8.106.224.sslip.io/g/o108-react-ghsa-hg79-j56m-fxgv-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
