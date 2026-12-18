---
sitemap: false
noindex: true
title: "ws GHSA-5v72-xg48-5rpm fix: upgrade to 3.3.1"
description: "Denial of Service in ws. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/ws-ghsa-5v72-xg48-5rpm-fix/
---
{% raw %}
# ws GHSA-5v72-xg48-5rpm fix: upgrade to 3.3.1

Denial of Service in ws. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-5v72-xg48-5rpm is

Denial of Service in ws.

Source: GitHub Advisory Database GHSA-5v72-xg48-5rpm, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 0.6.0 up to (not including) 1.1.5 are affected; 1.1.5 fixes it.

Versions from 2.0.0 up to (not including) 3.3.1 are affected; 3.3.1 fixes it.

## How to fix it with npm

- If ws is a direct dependency: npm install ws@3.3.1 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls ws
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "ws": "3.3.1" }, then run npm install.
- Run npm audit again; GHSA-5v72-xg48-5rpm should no longer be listed.

## Will the upgrade break my code?

For the 0.x, 2.x line the fix is in a new major version (1.1.5, 3.3.1), so APIs may have changed. Read the ws changelog between your version and the fixed one before merging, and expect code changes.

## References

- <https://github.com/websockets/ws/commit/a810bfa44f08c84ff3f43cc71327e9bb5fb273ef>
- <https://github.com/websockets/ws/commit/c4fe46608acd61fbf7397eadc47378903f95b78a>
- <https://github.com/websockets/ws/commit/f8fdcd40ac8be7318a6ee41f5ceb7e77c995b407>
- <https://github.com/websockets/ws>
- <https://snyk.io/vuln/npm:ws:20171108>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=ws-ghsa-5v72-xg48-5rpm-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [ws GHSA-5v72-xg48-5rpm fix: upgrade to 3.3.1](https://4eok.185.8.106.224.sslip.io/g/o108-ws-ghsa-5v72-xg48-5rpm-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [ws CVE-2026-48779 fix: upgrade to 8.21.0](/patchpilot-audit-action/fixes/ws-cve-2026-48779-fix/)
- [ws CVE-2026-45736 fix: upgrade to 8.20.1](/patchpilot-audit-action/fixes/ws-cve-2026-45736-fix/)
- [ws CVE-2026-140009 fix: upgrade to 8.23.0](/patchpilot-audit-action/fixes/ws-cve-2026-140009-fix/)
- [ws CVE-2024-37890 fix: upgrade to 8.17.1](/patchpilot-audit-action/fixes/ws-cve-2024-37890-fix/)
- [ws CVE-2021-32640 fix: upgrade to 7.4.6](/patchpilot-audit-action/fixes/ws-cve-2021-32640-fix/)
- [ws CVE-2016-10542 fix: upgrade to 1.1.1](/patchpilot-audit-action/fixes/ws-cve-2016-10542-fix/)
- [@xhmikosr/decompress CVE-2026-101894 fix: upgrade to 11.1.4](/patchpilot-audit-action/fixes/xhmikosr-decompress-cve-2026-101894-fix/)
- [xml2js CVE-2023-0842 fix: upgrade to 0.5.0](/patchpilot-audit-action/fixes/xml2js-cve-2023-0842-fix/)
- [xmldom CVE-2021-21366 fix: upgrade to 0.5.0](/patchpilot-audit-action/fixes/xmldom-cve-2021-21366-fix/)
- [@xmldom/xmldom CVE-2026-41672 fix: upgrade to 0.9.10](/patchpilot-audit-action/fixes/xmldom-xmldom-cve-2026-41672-fix/)
- [@xmldom/xmldom CVE-2026-41673 fix: upgrade to 0.9.10](/patchpilot-audit-action/fixes/xmldom-xmldom-cve-2026-41673-fix/)
- [@xmldom/xmldom CVE-2026-41674 fix: upgrade to 0.9.10](/patchpilot-audit-action/fixes/xmldom-xmldom-cve-2026-41674-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
