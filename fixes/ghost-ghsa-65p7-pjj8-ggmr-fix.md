---
sitemap: false
noindex: true
title: "ghost GHSA-65p7-pjj8-ggmr fix: upgrade to 4.15.1"
description: "Member account takeover. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/ghost-ghsa-65p7-pjj8-ggmr-fix/
---
{% raw %}
# ghost GHSA-65p7-pjj8-ggmr fix: upgrade to 4.15.1

Member account takeover. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-65p7-pjj8-ggmr is

Member account takeover.

An error in the implementation of the member email change functionality allows unauthenticated users to change the email address of arbitrary member accounts to one they control by crafting a request to the relevant API endpoint, and validating the new address via magic link sent to the new email address.

Ghost(Pro) has already been patched. Self-hosters are impacted if running Ghost a version between 3.18.0 and 4.15.0 with members functionality enabled.

Source: GitHub Advisory Database GHSA-65p7-pjj8-ggmr, licensed CC-BY 4.0.

## Affected versions and the fixed version

- Versions from 3.18.0 up to (not including) 3.42.6 are affected; 3.42.6 fixes it.
- Versions from 4.0.0 up to (not including) 4.15.1 are affected; 4.15.1 fixes it.

## How to fix it with npm

- If ghost is a direct dependency: npm install ghost@4.15.1 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls ghost
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "ghost": "4.15.1" }, then run npm install.
- Run npm audit again; GHSA-65p7-pjj8-ggmr should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/TryGhost/Ghost/security/advisories/GHSA-65p7-pjj8-ggmr>
- <https://github.com/TryGhost/Ghost>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=ghost-ghsa-65p7-pjj8-ggmr-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [ghost GHSA-65p7-pjj8-ggmr fix: upgrade to 4.15.1](https://4eok.185.8.106.224.sslip.io/g/o108-ghost-ghsa-65p7-pjj8-ggmr-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
## Related npm advisory fixes

- [ghost CVE-2026-70594 fix: upgrade to 6.54.1](/patchpilot-audit-action/fixes/ghost-cve-2026-70594-fix/)
- [ghost GHSA-7v28-g2pq-ggg8 fix: upgrade to 5.2.3](/patchpilot-audit-action/fixes/ghost-ghsa-7v28-g2pq-ggg8-fix/)
- [ghost CVE-2026-70593 fix: upgrade to 6.54.1](/patchpilot-audit-action/fixes/ghost-cve-2026-70593-fix/)
- [ghost CVE-2026-70592 fix: upgrade to 6.54.1](/patchpilot-audit-action/fixes/ghost-cve-2026-70592-fix/)
- [ghost CVE-2026-70591 fix: upgrade to 6.54.1](/patchpilot-audit-action/fixes/ghost-cve-2026-70591-fix/)
- [ghost CVE-2026-70589 fix: upgrade to 6.54.1](/patchpilot-audit-action/fixes/ghost-cve-2026-70589-fix/)
- [glob CVE-2025-64756 fix: upgrade to 11.1.0](/patchpilot-audit-action/fixes/glob-cve-2025-64756-fix/)
- [glob CVE-2026-118773 fix: upgrade to 14.0.2](/patchpilot-audit-action/fixes/glob-cve-2026-118773-fix/)
- [glob CVE-2026-144291 fix: upgrade to 14.0.6](/patchpilot-audit-action/fixes/glob-cve-2026-144291-fix/)
- [googleapis GHSA-7543-mr7h-6v86 fix: upgrade to 39.1.0](/patchpilot-audit-action/fixes/googleapis-ghsa-7543-mr7h-6v86-fix/)
- [graphql CVE-2023-26144 fix: upgrade to 16.8.1](/patchpilot-audit-action/fixes/graphql-cve-2023-26144-fix/)
- [ghost CVE-2026-70588 fix: upgrade to 6.54.1](/patchpilot-audit-action/fixes/ghost-cve-2026-70588-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
