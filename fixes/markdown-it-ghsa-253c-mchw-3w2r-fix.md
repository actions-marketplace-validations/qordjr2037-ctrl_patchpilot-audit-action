---
title: "markdown-it GHSA-253c-mchw-3w2r fix: upgrade to 15.0.1"
description: "markdown-it linkify: true has two quadratic paths, so a few hundred KB of markdown blocks the event loop for tens of seconds. Affected versions, the fixed…"
permalink: /fixes/markdown-it-ghsa-253c-mchw-3w2r-fix/
---
{% raw %}
# markdown-it GHSA-253c-mchw-3w2r fix: upgrade to 15.0.1

markdown-it linkify: true has two quadratic paths, so a few hundred KB of markdown blocks the event loop for tens of seconds. Affected versions, the fixed…

## What GHSA-253c-mchw-3w2r is

markdown-it linkify: true has two quadratic paths, so a few hundred KB of markdown blocks the event loop for tens of seconds.

Source: GitHub Advisory Database GHSA-253c-mchw-3w2r, licensed CC-BY 4.0.

## Affected versions and the fixed version

Versions from 15.0.0 up to (not including) 15.0.1 are affected; 15.0.1 fixes it.

Versions before 14.3.1 are affected; 14.3.1 fixes it.

## How to fix it with npm

- If markdown-it is a direct dependency: npm install markdown-it@15.0.1 (or the fixed version on your own major line, listed above)
- See every copy in your tree: npm ls markdown-it
- If it comes in through another package, update that parent package first. If the parent has no fixed release yet, add an overrides entry to package.json, for example "overrides": { "markdown-it": "15.0.1" }, then run npm install.
- Run npm audit again; GHSA-253c-mchw-3w2r should no longer be listed.

## Will the upgrade break my code?

Each fixed version above stays on the same major line as the affected versions, so by semver the upgrade should not change public APIs. Still run your test suite before merging. If you are on a major version below 14, reaching 14.3.1 is a major upgrade and may need code changes.

## References

- <https://github.com/markdown-it/markdown-it/security/advisories/GHSA-253c-mchw-3w2r>
- <https://github.com/markdown-it/markdown-it/commit/09fa07118dda4c953f058848f53dae88395618ca>
- <https://github.com/markdown-it/markdown-it/commit/aaadcfa6d817b3c5f89afb49d97c7b797a6dd4fd>
- <https://github.com/markdown-it/markdown-it/commit/ad70f6b7cff64bee10e42a774147112480ca0d49>
- <https://github.com/markdown-it/markdown-it>

---

**Get the breaking upgrade done as a pull request:** [PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github&utm_medium=pages&utm_content=markdown-it-ghsa-253c-mchw-3w2r-fix) opens the upgrade as a pull request and reruns your tests. Longer version of this note: [markdown-it GHSA-253c-mchw-3w2r fix: upgrade to 15.0.1](https://4eok.185.8.106.224.sslip.io/g/o108-markdown-it-ghsa-253c-mchw-3w2r-fix?utm_source=github&utm_medium=pages).

Run it in CI for free: [patchpilot-audit-action](https://github.com/qordjr2037-ctrl/patchpilot-audit-action) prints a table of every `npm audit` finding in your job summary.
{% endraw %}
