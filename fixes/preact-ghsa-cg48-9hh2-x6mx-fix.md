---
sitemap: false
noindex: true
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
## Related npm advisory fixes

- [preact CVE-2026-22028 fix: upgrade to 10.28.2](/patchpilot-audit-action/fixes/preact-cve-2026-22028-fix/)
- [prismjs CVE-2021-32723 fix: upgrade to 1.24.0](/patchpilot-audit-action/fixes/prismjs-cve-2021-32723-fix/)
- [prismjs CVE-2021-3801 fix: upgrade to 1.25.0](/patchpilot-audit-action/fixes/prismjs-cve-2021-3801-fix/)
- [postcss CVE-2026-69153 fix: upgrade to 8.5.23](/patchpilot-audit-action/fixes/postcss-cve-2026-69153-fix/)
- [prismjs CVE-2022-23647 fix: upgrade to 1.27.0](/patchpilot-audit-action/fixes/prismjs-cve-2022-23647-fix/)
- [postcss CVE-2026-45623 fix: upgrade to 8.5.12](/patchpilot-audit-action/fixes/postcss-cve-2026-45623-fix/)
- [pug-code-gen CVE-2024-36361 fix: upgrade to 3.0.3](/patchpilot-audit-action/fixes/pug-code-gen-cve-2024-36361-fix/)
- [postcss CVE-2023-44270 fix: upgrade to 8.4.31](/patchpilot-audit-action/fixes/postcss-cve-2023-44270-fix/)
- [puppeteer CVE-2019-5786 fix: upgrade to 1.13.0](/patchpilot-audit-action/fixes/puppeteer-cve-2019-5786-fix/)
- [postcss CVE-2021-23382 fix: upgrade to 8.2.13](/patchpilot-audit-action/fixes/postcss-cve-2021-23382-fix/)
- [qs CVE-2014-10064 fix: upgrade to 1.0.0](/patchpilot-audit-action/fixes/qs-cve-2014-10064-fix/)
- [playwright CVE-2025-59288 fix: upgrade to 1.55.1](/patchpilot-audit-action/fixes/playwright-cve-2025-59288-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
