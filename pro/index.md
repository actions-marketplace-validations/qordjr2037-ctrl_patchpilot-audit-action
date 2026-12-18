---
title: "npm audit upgrade plan: the order to apply every fix (PatchPilot Pro)"
description: "npx github:qordjr2037-ctrl/patchpilot-audit-action --plan turns npm audit output into an ordered plan: npm audit fix, non-breaking installs, breaking major upgrades, and a package.json overrides block for transitive packages."
permalink: /pro/
---
# npm audit upgrade plan: the order to apply every fix

`npm audit` tells you what is vulnerable. It does not tell you what to run, in which order, or what to do about a transitive package whose parent has no fixed release. `npx github:qordjr2037-ctrl/patchpilot-audit-action --plan` does that from the same `npm audit --json` output.

## What the plan contains

1. `npm audit fix`, listing the packages it covers without a breaking change.
2. One `npm install pkg@version` per package that needs a non-breaking upgrade outside the semver range `npm audit fix` will touch.
3. One `npm install pkg@version` per breaking major upgrade, ordered by severity, so you can run your tests after each one.
4. A `package.json` `overrides` block for transitive packages with no direct fix, using the lowest version above every advisory range.
5. The packages with no patched version at all, so you know to replace or remove them.

## Example

```text
# npm audit upgrade plan

5 vulnerable package(s), 4 step(s). Apply in this order and run your tests after each BREAKING step.

1. Safe, no breaking change: npm audit fix (1 package(s): a)
2. Non-breaking upgrade for lodash (high)
   npm install lodash@4.18.1
3. BREAKING major upgrade for minimist (critical): run your tests right after this one
   npm install minimist@1.2.8
4. Transitive packages with no direct fix: add to package.json, then npm install
   { "overrides": { "semver": ">=7.5.2" } }
```

## Free and Pro

- Free: `npx patchpilot-audit` prints the audit table. `npx github:qordjr2037-ctrl/patchpilot-audit-action --plan` without a key prints the step counts and the first step.
- Pro: the full plan. USD 12, paid once through Polar (merchant of record, handles tax). The license key is shown right after payment and never expires.

[Buy a PatchPilot Pro key](https://buy.polar.sh/polar_cl_iw7VGZvSvkqETX4aFsa8MlEGAN7Dl9BCcXjfF0PecLX)

Then run:

```sh
PATCHPILOT_KEY=<your key> npx github:qordjr2037-ctrl/patchpilot-audit-action --plan
```

The key is checked against Polar's public license endpoint. Your audit data never leaves your machine.

Related: [free npm audit summary page](../audit-report/) · [fix notes for 1000 npm advisories](../fixes/) · [source on GitHub](https://github.com/qordjr2037-ctrl/patchpilot-audit-action)
