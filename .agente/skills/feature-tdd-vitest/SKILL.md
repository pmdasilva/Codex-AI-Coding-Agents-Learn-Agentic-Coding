---
name: feature-tdd-vitest
description: Implement requested features or business rules with Vitest using a verified RED, GREEN, REFACTOR cycle while preserving existing behavior.
---

# Feature TDD with Vitest

Implement requested functionality through RED → GREEN → REFACTOR. Preserve the existing architecture and behavior throughout.

## Analyze before implementation

- Clarify the requested feature and derive observable acceptance criteria.
- Inspect the relevant architecture, related behavior, existing tests, dependencies and versions, platform constraints, and the installed Vitest version.
- Do not modify dependencies without authorization.
- Before changing existing components, follow `debug-safe-guard`. If behavior lacks coverage, use `characterization-testing` to capture it before implementation.

## Work one behavior at a time

Turn acceptance criteria into focused scenarios for the main path and relevant boundaries, invalid inputs, errors, edge cases, and integrations. Implement one behavior per cycle.

### RED

1. Write a focused test using the installed Vitest version and project conventions.
2. Run it before implementing the feature.
3. Confirm it fails for the expected missing behavior. If it passes, investigate whether the behavior already exists or the test is wrong. If it fails for another reason, resolve that cause before proceeding.

Do not implement the behavior before observing the expected failure.

### GREEN

1. Make the smallest production change that satisfies the failing test.
2. Avoid extra features and unrelated refactors.
3. Rerun the focused test and confirm it passes.
4. Run related tests and understand any failures before continuing.

### REFACTOR

After the behavior passes, review duplication, names, and organization. Simplify only where useful, preserve existing contracts, and rerun the focused and related tests to confirm behavior remains intact.

## Rules

- Use Vitest exclusively; respect the installed version and project conventions.
- Add one concise Portuguese comment to every test case, immediately before its `it` or `test`, explaining the behavior or reasoning that the test protects. Keep the comment focused on the test logic; do not narrate obvious syntax.
- Do not replace the test framework or update dependencies automatically.
- Do not edit files outside the requested scope, remove existing tests, ignore unexplained failures, or use mocks to hide defects.
- Report success only for checks that were actually run.

## Report

Summarize the feature and acceptance criteria, RED/GREEN/REFACTOR outcomes, changed files, test results, verified versions and platform constraints, possible regressions, and unresolved items.
