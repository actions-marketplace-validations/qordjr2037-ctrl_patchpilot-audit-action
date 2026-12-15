---
title: "ghost GHSA-7v28-g2pq-ggg8 fix: upgrade to 5.2.3"
description: "Ghost vulnerable to remote code execution in locale setting change. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix…"
permalink: /fixes/ghost-ghsa-7v28-g2pq-ggg8-fix/
---
{% raw %}
# ghost GHSA-7v28-g2pq-ggg8 fix: upgrade to 5.2.3

Ghost vulnerable to remote code execution in locale setting change. Affected versions, the fixed version, the npm commands to upgrade, and whether the fix…

## What GHSA-7v28-g2pq-ggg8 is

Ghost vulnerable to remote code execution in locale setting change.

A vulnerability in an upstream library means an authenticated attacker can abuse locale input to execute arbitrary commands from a file that has previously been uploaded using the file upload functionality in the post editor.

Fixed in 5.2.3, all 5.x sites should update as soon as possible. Fixed in 4.48.2, all 4.x sites should update as soon as possible.

Source: GitHub Advisory Database GHSA-7v28-g2pq-ggg8, licensed CC-BY 4.0.

## Affected versions and the fixed version

- Versions before 4.48.2 are affected; 4.48.2 fixes it.
- Versions from 5.0.0 up to (not including) 5.2.3 are affected; 5.2.3 fixes it.

## How to fix it with npm

- If ghost is a direct dependency: npm install ghost@5.2.3 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls ghost
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "ghost": "5.2.3" }, then run npm install.
- Run npm audit again; GHSA-7v28-g2pq-ggg8 should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 4, reaching 4.48.2 is a major upgrade and may need code changes.

## References

- <https://github.com/TryGhost/Ghost/security/advisories/GHSA-7v28-g2pq-ggg8>
- <https://github.com/TryGhost/Ghost>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=ghost-ghsa-7v28-g2pq-ggg8-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [ghost GHSA-7v28-g2pq-ggg8 fix: upgrade to 5.2.3](https://4eok.185.8.106.224.sslip.io/g/o108-ghost-ghsa-7v28-g2pq-ggg8-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
