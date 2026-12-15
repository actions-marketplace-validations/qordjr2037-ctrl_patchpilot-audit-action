---
title: "directus GHSA-6q22-g298-grjh fix: upgrade to 11.17.0"
description: "Directus: Unauthenticated Denial of Service via GraphQL Alias Amplification of Expensive Health Check Resolver. Affected versions, the fixed version, the…"
permalink: /fixes/directus-ghsa-6q22-g298-grjh-fix/
---
{% raw %}
# directus GHSA-6q22-g298-grjh fix: upgrade to 11.17.0

Directus: Unauthenticated Denial of Service via GraphQL Alias Amplification of Expensive Health Check Resolver. Affected versions, the fixed version, the…

## What GHSA-6q22-g298-grjh is

Directus: Unauthenticated Denial of Service via GraphQL Alias Amplification of Expensive Health Check Resolver.

The GraphQL specification permits a single query to repeat the same field multiple times using aliases, with each alias resolved independently by default. Directus did not deduplicate resolver invocations within a single request, meaning each alias triggered a full, independent execution of the underlying resolver.

The health check resolver ran all backend checks (database connectivity, cache, storage writes, and SMTP verification) on every invocation. Combined with unauthenticated access to the system GraphQL endpoint, this allowed an attacker to amplify resource consumption significantly from a single HTTP request, exhausting the database connection pool, storage I/O, and SMTP connections.

Source: GitHub Advisory Database GHSA-6q22-g298-grjh, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions before 11.17.0 are affected; 11.17.0 fixes it.

## How to fix it with npm

- If directus is a direct dependency: npm install directus@11.17.0
- See every copy in your tree: npm ls directus
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "directus": "11.17.0" }, then run npm install.
- Run npm audit again; GHSA-6q22-g298-grjh should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 11, reaching 11.17.0 is a major upgrade and may need code changes.

## References

- <https://github.com/directus/directus/security/advisories/GHSA-6q22-g298-grjh>
- <https://github.com/directus/directus>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=directus-ghsa-6q22-g298-grjh-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [directus GHSA-6q22-g298-grjh fix: upgrade to 11.17.0](https://4eok.185.8.106.224.sslip.io/g/o108-directus-ghsa-6q22-g298-grjh-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
