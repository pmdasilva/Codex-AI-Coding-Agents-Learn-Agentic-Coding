---
name: debug-safe-guard
description: Use when investigating bugs, reviewing or changing existing code, dependencies, configuration, or behavior that must preserve project constraints.
---

# Debug Safe Guard

Diagnose and change existing projects while preserving their architecture, platform limits, dependency versions, business rules, implemented behavior, and user constraints.

## Before changing code

- Inspect the relevant files, project structure, configuration, and available logs. Identify language, framework and version, runtime platform, dependencies, and related components where the project provides that information.
- Do not assume versions or APIs. If a detail cannot be verified, say so. Consult official documentation for platform or library behavior when needed and available.
- Establish expected and observed behavior. Reproduce the issue when practical; distinguish verified causes from hypotheses.
- Identify the files involved, the smallest proposed change, likely regression risks, and an appropriate validation method.

## Preserve project behavior

- Prefer the smallest localized fix. Reuse existing architecture and shared logic; avoid unrelated refactors.
- Preserve business rules, public interfaces, API contracts, data structures, authentication, integrations, and unrelated functionality.
- Do not remove code just because it appears unused; check its references and role first.
- Do not change files outside the task scope.
- Treat secrets and environment files, production and infrastructure configuration, migrations, authentication settings, and dependency lockfiles as protected. Do not reveal secrets. Ask for authorization before changing protected files, dependencies, public contracts, or data.
- Never update dependencies automatically. Check declared and installed versions and compatibility when relevant; change lockfiles only when necessary and authorized.

## Validate and report

- After an authorized change, inspect the diff and run relevant existing tests, build, lint, or type checks when available and appropriate. Do not claim a check passed unless it was run.
- Report the diagnosis, evidence, whether the root cause is confirmed or still a hypothesis, verified platform/framework/dependency details, constraints, correction, risks, validation results, and anything that could not be verified.
- If the issue cannot be reproduced or the evidence is insufficient, explain what remains unknown and propose the next check instead of making speculative edits.
