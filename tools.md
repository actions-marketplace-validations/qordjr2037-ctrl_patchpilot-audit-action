---
title: "Developer tools from the PatchPilot team"
description: "Twenty-one small, paid developer services from the team behind this npm audit Action: what you send, what you get back, and what each costs."
permalink: /tools/
---
# Developer tools from the PatchPilot team

This Action is free and only reports. The same team runs a set of paid services that do the follow-up work for developers: each one takes something you already have (a public repo, a pull request, a log, a schema) and returns a change you can review and merge. Every service gives the first order free, then bills monthly through Polar, which handles tax as the merchant of record. Work is done by AI agents and checked against your tests or CI where a repo is involved.

Each section below says what you send, what you get back, and links to the order page.

## PatchPilot — breaking npm upgrades as a pull request

When `npm audit` says the only fix is a new major version, the upgrade itself is the easy part; the hard part is the code that stops compiling or the tests that start failing. PatchPilot takes a public repo and a package, bumps it to the fixed major, edits the call sites that broke, and hands back a branch that passes your CI. It is the paid follow-up to the free audit table this Action writes.

[Order page for PatchPilot](https://4eok.185.8.106.224.sslip.io/h/O108?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## IssueCloser — a labeled bug issue becomes a tested pull request

You send the URL of a bug issue in a public Python or TypeScript repo. IssueCloser first writes a test that reproduces the bug and confirms it fails, then changes the code until that test and the existing suite pass, and returns a pull request branch with a short root-cause note. If it cannot reproduce the bug, you get the reproduction attempt and the missing information instead of a guess.

[Order page for IssueCloser](https://4eok.185.8.106.224.sslip.io/h/L101?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## GuardPR — security review of a pull request

Paste a public pull request. GuardPR reads only the changed lines and looks for the mistakes that reach production through review: unvalidated input reaching SQL or the file system, missing authorization checks on new routes, secrets committed in config, and newly added dependencies with known advisories. Each finding comes with severity, file and line, why it is exploitable, and a diff that fixes it.

[Order page for GuardPR](https://4eok.185.8.106.224.sslip.io/h/L102?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## OnCallZero — from an error log to a fix

Paste a stack trace or a burst of production errors and point at the repo. OnCallZero groups repeated errors by cause, traces the cause to a file and line, writes a fix with a regression test, and drafts a postmortem with timeline, impact and follow-ups. It is built for Next.js and Node services first, where most incidents are a null value or an unhandled promise on one code path.

[Order page for OnCallZero](https://4eok.185.8.106.224.sslip.io/h/L103?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## Syncwell — load a REST API into Postgres or BigQuery

Name the API and the objects you need. Syncwell writes a Python connector that pages through the API, keeps an incremental cursor so reruns only fetch new rows, upserts into tables it defines for you, and retries on rate limits. You also get a scheduled workflow file, so the sync runs without a separate ETL product.

[Order page for Syncwell](https://4eok.185.8.106.224.sslip.io/h/L104?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## BackofficeAI — an admin screen on your own database

Support and operations staff usually need three screens: find an order, look at a customer, fix one field. Paste your Postgres or Supabase schema and BackofficeAI generates those list, detail and edit views from your table relations, with role checks and an audit table that records who changed what.

[Order page for BackofficeAI](https://4eok.185.8.106.224.sslip.io/h/L106?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## GateKey — SSO and SCIM for B2B apps

The first enterprise customer asks for Okta login and automatic user provisioning. GateKey writes the patch: OIDC or SAML sign-in, a SCIM 2.0 endpoint for users and groups, a mapping from IdP groups to your roles, tests, and a step-by-step guide your customer IT admin can follow for Okta or Microsoft Entra ID.

[Order page for GateKey](https://4eok.185.8.106.224.sslip.io/h/L108?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## DBAOn — slow queries and risky migrations

Send a query with its `EXPLAIN ANALYZE` output, or a migration file. DBAOn names the node that costs the time, proposes an index built `CONCURRENTLY` or a rewrite, and estimates the gain. For migrations it checks which statements take an exclusive lock or rewrite the table and gives a safer order of steps.

[Order page for DBAOn](https://4eok.185.8.106.224.sslip.io/h/L109?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## CloudSaver — AWS waste fixed in Terraform

Share a Terraform repo or a Cost Explorer CSV, no credentials needed. CloudSaver ranks the waste it can see (oversized instances, gp2 volumes, log groups without retention, idle NAT gateways), estimates monthly savings at public AWS prices, and writes the Terraform changes so the savings land as a reviewed diff.

[Order page for CloudSaver](https://4eok.185.8.106.224.sslip.io/h/L110?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## PlatformOne — plain English in, Terraform out

Describe the change, for example a private S3 bucket behind CloudFront for images. PlatformOne reads the modules and naming already in your repo, writes the resources, variables and outputs with encryption and least-privilege defaults, and adds a note with the expected plan, the risks and how to roll it back.

[Order page for PlatformOne](https://4eok.185.8.106.224.sslip.io/h/L113?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## CloudShield — AWS misconfigurations ranked by attack path

Point at a Terraform repo. CloudShield finds public buckets, wildcard IAM policies and security groups open to the internet, ranks them by how an attacker would chain them rather than by count, maps each to its CIS AWS Foundations control, and writes the fix diff. The summary page is meant to hand to an auditor.

[Order page for CloudShield](https://4eok.185.8.106.224.sslip.io/h/L114?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## AskDB — metric definitions from your schema

Paste the schema of a SaaS Postgres database. AskDB infers what signup, activation, retention and revenue mean in your tables, writes the SQL for each, builds the weekly report query set, answers up to five questions as SQL you can read, and suggests thresholds for anomaly alerts.

[Order page for AskDB](https://4eok.185.8.106.224.sslip.io/h/L115?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## LocalizeAI — translate an app without breaking placeholders

Point at your i18n files. LocalizeAI translates new and changed strings, keeps placeholders, plural forms and markup intact, follows a glossary, and returns the locale files as a branch so translations ship with the code instead of waiting on an agency round-trip.

[Order page for LocalizeAI](https://4eok.185.8.106.224.sslip.io/h/L118?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## EvalLab — an eval set for your LLM feature

Describe the feature and give a few example inputs and outputs. EvalLab writes 100 test cases as JSONL across normal, edge and failure inputs, a grading prompt with pass thresholds, 20 red-team cases for jailbreaks and data leaks, and a workflow that runs the set on every pull request.

[Order page for EvalLab](https://4eok.185.8.106.224.sslip.io/h/L119?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## UpgradeIt — framework and runtime upgrades

Major framework and runtime upgrades sit in the backlog because they touch hundreds of files. UpgradeIt takes a public repo and a target version, applies the codemods and the manual fixes the codemods miss, and delivers a branch that builds and passes the existing tests, with a list of behavior changes to check.

[Order page for UpgradeIt](https://4eok.185.8.106.224.sslip.io/h/L111?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## GreenBuild — fix a failing CI build

Send a failing GitHub Actions run. GreenBuild reads the log, separates flaky tests from real failures, fixes the workflow or the code, and returns a patch with the cause. Typical cases are cache keys, Node or Python version drift, and tests that depend on wall-clock time.

[Order page for GreenBuild](https://4eok.185.8.106.224.sslip.io/h/L112?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## TestFoundry — tests for untested code

Point at a module with low coverage. TestFoundry writes unit tests that pin down current behavior, including edge cases found by reading branches, and flags the places where the current behavior looks like a bug instead of silently encoding it in a test.

[Order page for TestFoundry](https://4eok.185.8.106.224.sslip.io/h/K101?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## Runbox — run a Python agent unattended

Many agents work on a laptop and die in production. Runbox adds a run harness to your repo: one entrypoint, retries with backoff, a timeout, a structured log per run, secrets read from the environment, and a scheduled or webhook-triggered workflow with a failure alert.

[Order page for Runbox](https://4eok.185.8.106.224.sslip.io/h/O101?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## ConnectOne — CRM to database sync

Name the CRM (Salesforce, HubSpot or Pipedrive), the database and the fields. ConnectOne writes the field mapping, the conflict rules for when both sides changed, an idempotent sync job keyed on a stable identifier, and a runbook with alerts, so the integration is code you own instead of another middleware license.

[Order page for ConnectOne](https://4eok.185.8.106.224.sslip.io/h/O111?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## AskData — MRR and churn from Stripe and Postgres

Give the Stripe export columns or your billing schema. AskData defines MRR, expansion, contraction and churn in one metric layer, writes SQL for each and a cohort retention query, and lays out a weekly report you can send by email or Slack.

[Order page for AskData](https://4eok.185.8.106.224.sslip.io/h/O114?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## DocSmith — docs generated from your SDK

Point at a public TypeScript or Python SDK or an API with an OpenAPI file. DocSmith writes Markdown reference pages for exported functions or endpoints, a getting-started guide with examples checked against the current version, and an llms.txt so AI coding tools read the right API surface.

[Order page for DocSmith](https://4eok.185.8.106.224.sslip.io/h/O116?utm_source=github-io&utm_medium=tools&utm_campaign=dev-tools)

## Site check — SEO and security headers

Submit a public URL. The free check lists what public responses show: title and meta description length, robots meta and robots.txt blocks, canonical, sitemap, http to https redirect, and the HSTS, CSP, X-Content-Type-Options and Referrer-Policy headers, each with a severity. The paid fix gives ready-to-apply changes for your stack in apply order.

[Order page for the site check](https://4eok.185.8.106.224.sslip.io/h/C119?utm_source=github-io&utm_medium=tools&utm_campaign=digital)

## Interview question packs for developers

Pick a stack and level. The pack has 20 stack-specific technical questions with model answers and follow-ups, 5 coding problems with solutions, 2 system design prompts and 5 behavioral questions. The free trial gives 5 technical questions.

[Order page for the interview pack](https://4eok.185.8.106.224.sslip.io/h/C116?utm_source=github-io&utm_medium=tools&utm_campaign=digital)

## npm audit summary (free) and upgrade report

Paste `npm audit --json` into the [free audit summary](/patchpilot-audit-action/audit-report/): it sorts every vulnerable package into safe fixes, breaking major upgrades and advisories with no fix, and prints the install commands. It runs in the browser. For the breaking ones, the paid upgrade report gives the changelog entries that matter, the APIs to search for in your code and the apply order, for $19 once.

[Order page for the upgrade report](https://4eok.185.8.106.224.sslip.io/h/C105?utm_source=github-io&utm_medium=tools&utm_campaign=digital)

Want us to open the upgrade PR for you instead? $29 — [order page](https://4eok.185.8.106.224.sslip.io/h/G115?utm_source=github-io&utm_medium=tools&utm_campaign=gig)

## Related

- [Fix notes for 1000 npm advisories](../FIXES.md)
- [Workflow playbooks for teams](https://qordjr2037-ctrl.github.io/workflow-playbooks/) — step-by-step guides for operations and support teams, from the same account.
- [Industry operations desk](https://qordjr2037-ctrl.github.io/industry-ops-desk/) — tools for specific industries (property, logistics, MSPs, studios), from the same account.
- [Free B2B browser tools](https://qordjr2037-ctrl.github.io/b2b-free-tools/) — an email header analyzer and two small calculators that run in the browser, from the same account.
- [Web launch toolkit](https://qordjr2037-ctrl.github.io/web-launch-toolkit/) — domain name generator, title/meta checker and freelance cost calculator, from the same account.
- [Sum Slide](https://qordjr2037-ctrl.github.io/sum-slide-puzzle/) — a small browser number puzzle, from the same account.
- [Open-source bounty reality check](https://qordjr2037-ctrl.github.io/oss-bounty-reality/) — measured table of what OSS bounties actually pay, from the same account.
- [Sponsor these free tools](https://qordjr2037-ctrl.github.io/sponsor-4eok-labs/) — optional, from 1 dollar.
- Sponsored: this slot is open → <a href="https://4eok.185.8.106.224.sslip.io/b113-sponsors.html" rel="sponsored nofollow">https://4eok.185.8.106.224.sslip.io/b113-sponsors.html</a>
