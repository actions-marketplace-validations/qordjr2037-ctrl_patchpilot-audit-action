---
title: "preact GHSA-cg48-9hh2-x6mx fix: upgrade to 10.0.0-beta.1"
description: "HTML Injection in preact. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/preact-ghsa-cg48-9hh2-x6mx-fix/
---
{% raw %}
# preact GHSA-cg48-9hh2-x6mx fix: upgrade to 10.0.0-beta.1

HTML Injection in preact. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-cg48-9hh2-x6mx is

HTML Injection in preact.

Versions of preact 10.x on prerelease tags alpha and beta prior to 10.0.0-beta.1 are vulnerable to HTML Injection. Due to insufficient input validation the package allows attackers to inject JavaScript objects as virtual-dom nodes, which may lead to Cross-Site Scripting. This requires user input parsed with JSON.parse() to be passed directly into JSX without sanitization.

Upgrade to version 10.0.0-beta.1.

Source: GitHub Advisory Database GHSA-cg48-9hh2-x6mx, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 10.0.0-alpha.0 up to (not including) 10.0.0-beta.1 are affected; 10.0.0-beta.1 fixes it.

## How to fix it with npm

- If preact is a direct dependency: npm install preact@10.0.0-beta.1
- See every copy in your tree: npm ls preact
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "preact": "10.0.0-beta.1" }, then run npm install.
- Run npm audit again; GHSA-cg48-9hh2-x6mx should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/developit/preact/pull/1528>
- <https://github.com/developit/preact>
- <https://github.com/developit/preact/releases/tag/10.0.0-beta.1>
- <https://medium.com/dailyjs/exploiting-script-injection-flaws-in-reactjs-883fb1fe36c1>
- <https://www.npmjs.com/advisories/835>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=preact-ghsa-cg48-9hh2-x6mx-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [preact GHSA-cg48-9hh2-x6mx fix: upgrade to 10.0.0-beta.1](https://4eok.185.8.106.224.sslip.io/g/o108-preact-ghsa-cg48-9hh2-x6mx-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
