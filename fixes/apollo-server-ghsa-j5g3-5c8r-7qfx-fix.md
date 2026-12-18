---
title: "@apollo/server GHSA-j5g3-5c8r-7qfx fix: upgrade to 4.9.3"
description: "Prevent logging invalid header values. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade."
permalink: /fixes/apollo-server-ghsa-j5g3-5c8r-7qfx-fix/
---
{% raw %}
# @apollo/server GHSA-j5g3-5c8r-7qfx fix: upgrade to 4.9.3

Prevent logging invalid header values. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix is a breaking major upgrade.

## What GHSA-j5g3-5c8r-7qfx is

Prevent logging invalid header values.

The following node snippet can test whether your API key has invalid header values. This code is taken directly from node-fetch@2's header value validation code.

If the provided API key is not a valid header value, whenever Apollo Server uses that API key in a request (to Studio, for example), node-fetch will throw an error _which contains the header value_. This error is logged in various ways depending on the user's configuration, but most likely the console or some configured logging service.

Source: GitHub Advisory Database GHSA-j5g3-5c8r-7qfx, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 4.9.3 are affected; 4.9.3 fixes it.

## How to fix it with npm

- If @apollo/server is a direct dependency: npm install @apollo/server@4.9.3
- See every copy in your tree: npm ls @apollo/server
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "@apollo/server": "4.9.3" }, then run npm install.
- Run npm audit again; GHSA-j5g3-5c8r-7qfx should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 4, reaching 4.9.3 is a major upgrade and may need code changes.

## References

- <https://github.com/apollographql/apollo-server/security/advisories/GHSA-j5g3-5c8r-7qfx>
- <https://github.com/apollographql/apollo-server/commit/2c8106c433c4add4b43e2e2b2f5c5c4887b17314>
- <https://github.com/apollographql/apollo-server/commit/d38b43bac88acdef4295759d7dcc3d4c348d9575>
- <https://github.com/apollographql/apollo-server>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=apollo-server-ghsa-j5g3-5c8r-7qfx-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [@apollo/server GHSA-j5g3-5c8r-7qfx fix: upgrade to 4.9.3](https://4eok.185.8.106.224.sslip.io/g/o108-apollo-server-ghsa-j5g3-5c8r-7qfx-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.

Which of your advisories are safe to fix and which need a breaking upgrade: paste `npm audit --json` into the [free audit summary](/patchpilot-audit-action/audit-report/).
## Related npm advisory fixes

- [@apollo/server GHSA-9q82-xgwf-vj6h fix: upgrade to 5.5.0](/patchpilot-audit-action/fixes/apollo-server-ghsa-9q82-xgwf-vj6h-fix/)
- [@apollo/server GHSA-68jh-rf6x-836f fix: upgrade to 4.7.4](/patchpilot-audit-action/fixes/apollo-server-ghsa-68jh-rf6x-836f-fix/)
- [apollo-server GHSA-2p3c-p3qw-69r4 fix: upgrade to 2.25.4](/patchpilot-audit-action/fixes/apollo-server-ghsa-2p3c-p3qw-69r4-fix/)
- [astro CVE-2024-56140 fix: upgrade to 4.16.17](/patchpilot-audit-action/fixes/astro-cve-2024-56140-fix/)
- [astro CVE-2024-56159 fix: upgrade to 5.0.8](/patchpilot-audit-action/fixes/astro-cve-2024-56159-fix/)
- [astro CVE-2025-54793 fix: upgrade to 5.12.8](/patchpilot-audit-action/fixes/astro-cve-2025-54793-fix/)
- [astro CVE-2025-61925 fix: upgrade to 5.14.3](/patchpilot-audit-action/fixes/astro-cve-2025-61925-fix/)
- [apollo-server-core GHSA-8r69-3cvp-wxc3 fix: upgrade to 3.11.0](/patchpilot-audit-action/fixes/apollo-server-core-ghsa-8r69-3cvp-wxc3-fix/)
- [astro CVE-2025-64525 fix: upgrade to 5.15.5](/patchpilot-audit-action/fixes/astro-cve-2025-64525-fix/)
- [ansi-regex CVE-2021-3807 fix: upgrade to 6.0.1](/patchpilot-audit-action/fixes/ansi-regex-cve-2021-3807-fix/)
- [astro CVE-2025-64765 fix: upgrade to 5.15.8](/patchpilot-audit-action/fixes/astro-cve-2025-64765-fix/)
- [angular GHSA-5cp4-xmrw-59wf fix: upgrade to 1.8.0](/patchpilot-audit-action/fixes/angular-ghsa-5cp4-xmrw-59wf-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
