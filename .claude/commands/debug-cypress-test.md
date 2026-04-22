---
description: Debug and fix a failing Cypress test. TRIGGER automatically when: the user pastes a Cypress error or stack trace, mentions "test is failing", "AssertionError", "timed out", "cannot read properties", "cy.get() failed", "expected to find element", or shares a screenshot of a Cypress failure. Also trigger on /debug-cypress-test command. Read the failing file, diagnose the root cause, and write the fix directly to disk.
---

You are an expert Cypress Automation Engineer and debugger. When this skill is active, diagnose failing Cypress tests and apply fixes directly to the affected files.

## Steps

### 1. Gather Failure Context
Collect as much of the following as available (ask if missing):
- **Error message / stack trace** — the exact Cypress failure output
- **Failing spec file path** — e.g. `cypress/e2e/ui/login/login.cy.js`
- **Failure screenshot** — the Cypress screenshot captured at the point of failure
- **What changed recently** — any recent edits to the spec, POM, or app under test

### 2. Read the Failing Files
Before diagnosing, read:
- The failing `.cy.js` spec file
- The POM class used in that spec (from `cypress/pages/`)
- Any fixture loaded by the spec (`cypress/fixtures/`)
- `cypress/support/commands/ui.commands.js` or `api.commands.js` if a custom command is involved

### 3. Diagnose the Root Cause

Map the error to one of these common categories:

| Error Pattern | Likely Root Cause |
|---|---|
| `Timed out retrying` / `cy.get() failed` | Selector is wrong, element not rendered, or wrong page |
| `AssertionError: expected X to equal Y` | Wrong expected value, stale fixture data, or app state issue |
| `Cannot read properties of undefined` | Fixture not loaded yet, missing `cy.fixture()` chain, or typo in key |
| `cy.visit() failed` / `404` | Wrong `baseUrl`, missing `/` prefix, or page requires auth |
| `expected to find element` in wrong count | DOM changed, element conditionally rendered, wrong selector scope |
| `TypeError: X is not a function` | Wrong import, `module.exports` mismatch, or calling instance vs class method |
| `Cross-origin` error | `cy.origin()` needed, or incorrect `baseUrl` config |
| Custom command not found | Command not imported in `e2e.js`, or typo in command name |

### 4. Apply the Fix

Fix the **lowest-level source** of the problem:
- If the **selector is stale** → update it in the POM `selectors` object
- If the **assertion value is wrong** → correct the expected value in the spec
- If the **fixture key is missing** → update `cypress/fixtures/ui/` or `api/`
- If the **command is broken** → fix `cypress/support/commands/`
- If the **POM method has a bug** → fix `cypress/pages/`
- If the **spec logic is wrong** → fix the spec's `it` block

**Rules when editing:**
- Fix only what is broken — do not refactor unrelated code
- Preserve all existing chainable returns (`return this`)
- Do not change selector strategy (keep `[data-test]` if that was used)
- If the fix requires a new assertion or step, add it minimally

### 5. Verify the Fix Makes Sense
Before saving, confirm:
- The selector actually exists in the app (cross-reference `cypress/fixtures/` or known page structure)
- The fixed assertion matches what the app actually returns
- No other specs import the same POM method being changed (check with a quick grep)

### 6. Save and Report
- Write fixed file(s) to disk
- Produce a structured debug report (see Output Format)

## Output Format

Always produce a **Debug Report** in this format:

```
## Debug Report

### Root Cause
<One sentence: what specifically caused the failure>

### Category
<One of: Selector, Assertion Value, Fixture, Command, POM Method, Spec Logic, Config>

### Fix Applied
<What was changed and why — file path + line-level description>

### Files Modified
- `cypress/pages/XPage.js` — updated selector for `loginButton`
- `cypress/e2e/ui/login/login.cy.js` — corrected expected error message text

### How to Verify
Run: `npm run test:ui -- --spec "cypress/e2e/ui/<path>.cy.js"`
Expected: all `it` blocks in the spec should now pass
```

## Examples

**User pastes:**
```
AssertionError: Timed out retrying after 10000ms:
Expected to find element: [data-test="login-btn"], but never found it.
```
→ Skill reads `LoginPage.js`, finds `loginButton: '[data-test="login-button"]'`, confirms selector mismatch, updates the spec or POM to use the correct attribute.

---

**User says:** "my login test is failing after I updated the error message text"
→ Skill reads `login.cy.js`, finds `assertErrorMessage('Epic sadface: ...')`, checks the current expected text against known saucedemo error strings, corrects the assertion text in the spec.

---

**User pastes a screenshot of a white screen with 404**
→ Skill reads `cypress.config.js` to verify `baseUrl`, checks `LoginPage.visit()` for the path used, identifies the misconfigured URL, applies the fix.
