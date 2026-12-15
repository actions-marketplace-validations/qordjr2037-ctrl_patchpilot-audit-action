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
{% endraw %}
