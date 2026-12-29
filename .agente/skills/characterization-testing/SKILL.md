---
name: characterization-testing
description: Create tests that record an application's observed behavior before bug fixes, refactors, dependency changes, or other modifications, especially where existing coverage is insufficient.
---

# Characterization Testing

Capture reproducible, observable behavior before production changes. A characterization test documents what the system does; it does not claim that behavior is correct business behavior.

## Boundaries

- Do not change production code, dependencies, project configuration, public contracts, or existing tests as part of characterization.
- Do not fix bugs, refactor, or invent expected results. Preserve suspicious behavior in the recorded observation and call it out separately.
- Creating isolated test files, fixtures, and behavior notes is allowed. Avoid destructive actions, real personal data, and access to production services.

## Inspect the environment

Before adding tests, inspect the project structure and relevant files. Read `package.json`, identify the Node.js and Vite versions, check the installed Vitest version and lockfile, and inspect `vitest.config.ts` and existing test configuration when present. Also identify external services and platform limits where verifiable. Consult documentation compatible with the installed versions. State what could not be verified; do not presume compatibility.

## Vitest only

- Use Vitest exclusively for characterization tests. Do not use Jest, Mocha, Jasmine, or Node's test runner.
- Use the project's existing conventions and `.test.ts` or `.test.js` files. Use Vitest's `describe`, `it`, `test`, and `expect`; use `vi.fn` and `vi.mock` when needed.
- Prefer deterministic tests and avoid unstable snapshots.
- Do not install or update Vitest, replace the test framework, or modify `package.json`, lockfiles, or configuration without authorization. If Vitest is unavailable, report the blocker instead of adding another runner or installing it.

## Observe and capture behavior

For each selected function or component, inspect its inputs, outputs, side effects, dependencies, exceptions, edge cases, and public contracts. Use the original implementation with reproducible inputs to confirm outcomes; do not derive expected values solely from reading the code.

Prioritize existing execution paths, common and boundary inputs, empty or null values where accepted, errors, known historical behavior, and observable side effects. Isolate external resources so tests cannot change real systems.

For each scenario:

1. Choose behavior relevant to the requested change.
2. Prepare repeatable inputs and isolate dependencies or side effects as needed.
3. Run the unmodified implementation and record the observed result.
4. Add a test for that result without changing production code.
5. Run the relevant test with the project's local Vitest installation and package manager, then confirm production files remain unchanged. Prefer running only the related test file.

Keep observations separate from hypotheses. If behavior cannot be run in this environment, do not fabricate a passing test or expected result; report the limitation.

## Report

Summarize the components examined, installed Vitest version (or that it could not be identified), test files and scenarios created, suspicious behavior preserved, coverage and gaps, environment restrictions, and validation results. State the number of tests run and how many passed or failed; state clearly when tests could not run. Identify subsequent production changes as follow-up work, not as part of characterization.
