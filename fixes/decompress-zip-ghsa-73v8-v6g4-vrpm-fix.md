---
sitemap: false
noindex: true
title: "decompress-zip GHSA-73v8-v6g4-vrpm fix: upgrade to 0.3.2"
description: "Arbitrary File Overwrite in decompress-zip. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major…"
permalink: /fixes/decompress-zip-ghsa-73v8-v6g4-vrpm-fix/
---
{% raw %}
# decompress-zip GHSA-73v8-v6g4-vrpm fix: upgrade to 0.3.2

Arbitrary File Overwrite in decompress-zip. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major…

## What GHSA-73v8-v6g4-vrpm is

Arbitrary File Overwrite in decompress-zip.

Vulnerable versions of decompress-zip are affected by the Zip-Slip vulnerability, an arbitrary file write vulnerability. The vulnerability occurs because decompress-zip does not verify that extracted files do not resolve to targets outside of the extraction root directory.

For decompress-zip 0.2.x upgrade to 0.2.2 or later. For decompress-zip 0.3.x upgrade to 0.3.2 or later.

Source: GitHub Advisory Database GHSA-73v8-v6g4-vrpm, licensed CC-BY 4.0.

## Affected versions and the fixed version

- Versions before 0.2.2 are affected; 0.2.2 fixes it.
- Versions from 0.3.0 up to (not including) 0.3.2 are affected; 0.3.2 fixes it.

## How to fix it with npm

- If decompress-zip is a direct dependency: npm install decompress-zip@0.3.2 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls decompress-zip
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "decompress-zip": "0.3.2" }, then run npm install.
- Run npm audit again; GHSA-73v8-v6g4-vrpm should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/nodejs/security-wg/blob/master/vuln/npm/488.json>
- <https://snyk.io/research/zip-slip-vulnerability>
- <https://www.npmjs.com/advisories/777>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=decompress-zip-ghsa-73v8-v6g4-vrpm-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [decompress-zip GHSA-73v8-v6g4-vrpm fix: upgrade to 0.3.2](https://4eok.185.8.106.224.sslip.io/g/o108-decompress-zip-ghsa-73v8-v6g4-vrpm-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [diff CVE-2026-24001 fix: upgrade to 8.0.3](/patchpilot-audit-action/fixes/diff-cve-2026-24001-fix/)
- [debug CVE-2017-20165 fix: upgrade to 3.1.0](/patchpilot-audit-action/fixes/debug-cve-2017-20165-fix/)
- [directus CVE-2022-23080 fix: upgrade to 9.7.0](/patchpilot-audit-action/fixes/directus-cve-2022-23080-fix/)
- [debug CVE-2017-16137 fix: upgrade to 4.3.1](/patchpilot-audit-action/fixes/debug-cve-2017-16137-fix/)
- [directus CVE-2022-26969 fix: upgrade to 9.7.0](/patchpilot-audit-action/fixes/directus-cve-2022-26969-fix/)
- [css-what CVE-2026-141401 fix: upgrade to 8.1.0](/patchpilot-audit-action/fixes/css-what-cve-2026-141401-fix/)
- [directus CVE-2022-36031 fix: upgrade to 9.15.0](/patchpilot-audit-action/fixes/directus-cve-2022-36031-fix/)
- [css-what CVE-2026-141400 fix: upgrade to 8.1.0](/patchpilot-audit-action/fixes/css-what-cve-2026-141400-fix/)
- [directus CVE-2023-26492 fix: upgrade to 9.23.0](/patchpilot-audit-action/fixes/directus-cve-2023-26492-fix/)
- [css-what CVE-2026-141399 fix: upgrade to 8.1.0](/patchpilot-audit-action/fixes/css-what-cve-2026-141399-fix/)
- [directus CVE-2023-27474 fix: upgrade to 9.23.0](/patchpilot-audit-action/fixes/directus-cve-2023-27474-fix/)
- [cross-spawn CVE-2026-137199 fix: upgrade to 7.1.0](/patchpilot-audit-action/fixes/cross-spawn-cve-2026-137199-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
