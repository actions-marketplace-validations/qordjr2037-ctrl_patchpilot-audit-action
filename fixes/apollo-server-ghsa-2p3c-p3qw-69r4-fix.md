---
title: "apollo-server GHSA-2p3c-p3qw-69r4 fix: upgrade to 2.25.4"
description: "The graphql-upload library included in Apollo Server 2 is vulnerable to CSRF mutations. Affected versions, the fixed version, the npm commands to upgrade,…"
permalink: /fixes/apollo-server-ghsa-2p3c-p3qw-69r4-fix/
---
{% raw %}
# apollo-server GHSA-2p3c-p3qw-69r4 fix: upgrade to 2.25.4

The graphql-upload library included in Apollo Server 2 is vulnerable to CSRF mutations. Affected versions, the fixed version, the npm commands to upgrade,…

## What GHSA-2p3c-p3qw-69r4 is

The graphql-upload library included in Apollo Server 2 is vulnerable to CSRF mutations.

If your GraphQL server uses graphql-upload and uses SameSite=None cookies for authentication, then JS on any origin can cause browsers to send cookie-authenticated mutations to your GraphQL server, which will be executed without checking your CORS policy first. (The attack won't be able to see the response to the mutation if your CORS policy is set up properly, but the side effects of the…

Additionally, if your GraphQL server uses graphql-upload and relies on network properties for security (whether by explicitly looking at the client's IP address or by only being available on a private network), then JS on any origin can cause browsers (which may be on a private network or have an allowed IP address) to send mutations to your GraphQL server, which will be executed without…

Source: GitHub Advisory Database GHSA-2p3c-p3qw-69r4, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 2.0.0 up to (not including) 2.25.4 are affected; 2.25.4 fixes it.

## How to fix it with npm

- If apollo-server is a direct dependency: npm install apollo-server@2.25.4
- See every copy in your tree: npm ls apollo-server
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "apollo-server": "2.25.4" }, then run npm install.
- Run npm audit again; GHSA-2p3c-p3qw-69r4 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging.

## References

- <https://github.com/apollographql/apollo-server/security/advisories/GHSA-2p3c-p3qw-69r4>
- <https://github.com/jaydenseric/graphql-multipart-request-spec/pull/64>
- <https://github.com/apollographql/apollo-server/commit/82d44985ddca8e61557957d67f41e9c1a705a5ca>
- <https://github.com/apollographql/apollo-server>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=apollo-server-ghsa-2p3c-p3qw-69r4-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [apollo-server GHSA-2p3c-p3qw-69r4 fix: upgrade to 2.25.4](https://4eok.185.8.106.224.sslip.io/g/o108-apollo-server-ghsa-2p3c-p3qw-69r4-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.

Which of your advisories are safe to fix and which need a breaking upgrade: paste `npm audit --json` into the [free audit summary](/patchpilot-audit-action/audit-report/).
## Related npm advisory fixes

- [@apollo/server GHSA-68jh-rf6x-836f fix: upgrade to 4.7.4](/patchpilot-audit-action/fixes/apollo-server-ghsa-68jh-rf6x-836f-fix/)
- [@apollo/server GHSA-9q82-xgwf-vj6h fix: upgrade to 5.5.0](/patchpilot-audit-action/fixes/apollo-server-ghsa-9q82-xgwf-vj6h-fix/)
- [@apollo/server GHSA-j5g3-5c8r-7qfx fix: upgrade to 4.9.3](/patchpilot-audit-action/fixes/apollo-server-ghsa-j5g3-5c8r-7qfx-fix/)
- [apollo-server-core GHSA-8r69-3cvp-wxc3 fix: upgrade to 3.11.0](/patchpilot-audit-action/fixes/apollo-server-core-ghsa-8r69-3cvp-wxc3-fix/)
- [ansi-regex CVE-2021-3807 fix: upgrade to 6.0.1](/patchpilot-audit-action/fixes/ansi-regex-cve-2021-3807-fix/)
- [angular GHSA-5cp4-xmrw-59wf fix: upgrade to 1.8.0](/patchpilot-audit-action/fixes/angular-ghsa-5cp4-xmrw-59wf-fix/)
- [astro CVE-2024-56140 fix: upgrade to 4.16.17](/patchpilot-audit-action/fixes/astro-cve-2024-56140-fix/)
- [angular CVE-2019-10768 fix: upgrade to 1.7.9](/patchpilot-audit-action/fixes/angular-cve-2019-10768-fix/)
- [astro CVE-2024-56159 fix: upgrade to 5.0.8](/patchpilot-audit-action/fixes/astro-cve-2024-56159-fix/)
- [@angular/core CVE-2026-88057 fix: upgrade to 22.1.0](/patchpilot-audit-action/fixes/angular-core-cve-2026-88057-fix/)
- [astro CVE-2025-54793 fix: upgrade to 5.12.8](/patchpilot-audit-action/fixes/astro-cve-2025-54793-fix/)
- [@angular/core CVE-2026-52725 fix: upgrade to 22.0.0-rc.2](/patchpilot-audit-action/fixes/angular-core-cve-2026-52725-fix/)

All npm advisory fix notes: [fix index](/patchpilot-audit-action/fixes/)
{% endraw %}
