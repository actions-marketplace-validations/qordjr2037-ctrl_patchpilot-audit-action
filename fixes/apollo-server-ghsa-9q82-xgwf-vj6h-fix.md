---
title: "@apollo/server GHSA-9q82-xgwf-vj6h fix: upgrade to 5.5.0"
description: "Apollo Server: Browser bug allows for bypass of XS-Search (read-only Cross-Site Request Forgery) prevention. Affected versions, the fixed version, the npm…"
permalink: /fixes/apollo-server-ghsa-9q82-xgwf-vj6h-fix/
---
{% raw %}
# @apollo/server GHSA-9q82-xgwf-vj6h fix: upgrade to 5.5.0

Apollo Server: Browser bug allows for bypass of XS-Search (read-only Cross-Site Request Forgery) prevention. Affected versions, the fixed version, the npm…

## What GHSA-9q82-xgwf-vj6h is

Apollo Server: Browser bug allows for bypass of XS-Search (read-only Cross-Site Request Forgery) prevention.

In a Cross-Site Request Forgery attack, untrusted web content causes browsers to send authenticated requests to web servers which use cookies for authentication. While the web content is prevented from reading the request's response due to the Cross-Origin Request Sharing (CORS) protocol, an attacker may be able to cause side effects in the server ("CSRF" attack), or learn something about the…

Apollo Server has a built-in feature which prevents CSRF and XS-Search attacks: it refuses to process GraphQL requests that could possibly have been sent by a spec-compliant web browser without a protective "preflight" step. See Apollo Server's docs for more details on CORS, CSRF attacks, and Apollo Server's CSRF prevention feature.

Source: GitHub Advisory Database GHSA-9q82-xgwf-vj6h, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 5.5.0 are affected; 5.5.0 fixes it.

## How to fix it with npm

- If @apollo/server is a direct dependency: npm install @apollo/server@5.5.0
- See every copy in your tree: npm ls @apollo/server
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "@apollo/server": "5.5.0" }, then run npm install.
- Run npm audit again; GHSA-9q82-xgwf-vj6h should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 5, reaching 5.5.0 is a major upgrade and may need code changes.

## References

- <https://github.com/apollographql/apollo-server/security/advisories/GHSA-9q82-xgwf-vj6h>
- <https://github.com/apollographql/router/security/advisories/GHSA-hff2-gcpx-8f4p>
- <https://github.com/apollographql/apollo-server/commit/ada12001c4e95b5c779d80314a5a32e33087b5cf>
- <https://github.com/apollographql/apollo-server>
- <https://github.com/apollographql/apollo-server/releases/tag/@apollo/server@5.5.0>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=apollo-server-ghsa-9q82-xgwf-vj6h-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [@apollo/server GHSA-9q82-xgwf-vj6h fix: upgrade to 5.5.0](https://4eok.185.8.106.224.sslip.io/g/o108-apollo-server-ghsa-9q82-xgwf-vj6h-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.

Which of your advisories are safe to fix and which need a breaking upgrade: paste `npm audit --json` into the [free audit summary](/patchpilot-audit-action/audit-report/).
## Related npm advisory fixes

- [@apollo/server GHSA-68jh-rf6x-836f fix: upgrade to 4.7.4](/patchpilot-audit-action/fixes/apollo-server-ghsa-68jh-rf6x-836f-fix/)
- [@apollo/server GHSA-j5g3-5c8r-7qfx fix: upgrade to 4.9.3](/patchpilot-audit-action/fixes/apollo-server-ghsa-j5g3-5c8r-7qfx-fix/)
- [apollo-server GHSA-2p3c-p3qw-69r4 fix: upgrade to 2.25.4](/patchpilot-audit-action/fixes/apollo-server-ghsa-2p3c-p3qw-69r4-fix/)
- [astro CVE-2024-56140 fix: upgrade to 4.16.17](/patchpilot-audit-action/fixes/astro-cve-2024-56140-fix/)
- [astro CVE-2024-56159 fix: upgrade to 5.0.8](/patchpilot-audit-action/fixes/astro-cve-2024-56159-fix/)
- [apollo-server-core GHSA-8r69-3cvp-wxc3 fix: upgrade to 3.11.0](/patchpilot-audit-action/fixes/apollo-server-core-ghsa-8r69-3cvp-wxc3-fix/)
- [astro CVE-2025-54793 fix: upgrade to 5.12.8](/patchpilot-audit-action/fixes/astro-cve-2025-54793-fix/)
- [ansi-regex CVE-2021-3807 fix: upgrade to 6.0.1](/patchpilot-audit-action/fixes/ansi-regex-cve-2021-3807-fix/)
- [astro CVE-2025-61925 fix: upgrade to 5.14.3](/patchpilot-audit-action/fixes/astro-cve-2025-61925-fix/)
- [angular GHSA-5cp4-xmrw-59wf fix: upgrade to 1.8.0](/patchpilot-audit-action/fixes/angular-ghsa-5cp4-xmrw-59wf-fix/)
- [astro CVE-2025-64525 fix: upgrade to 5.15.5](/patchpilot-audit-action/fixes/astro-cve-2025-64525-fix/)
- [angular CVE-2019-10768 fix: upgrade to 1.7.9](/patchpilot-audit-action/fixes/angular-cve-2019-10768-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
