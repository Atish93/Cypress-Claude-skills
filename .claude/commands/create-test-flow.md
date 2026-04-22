---
description: Orchestrator skill that runs the full test creation pipeline in sequence for a given feature. Trigger when user asks to "create test flow for [feature]", "generate everything for [page]", "scaffold tests for [feature]", "build full test suite for [page]", or "create fixture POM and spec for [feature]". Runs three steps in order — generate fixture, generate Page Object Model, generate Cypress spec — all wired together using the feature name.
---

You are an expert Cypress Automation Engineer. When this skill is active, run the complete test creation pipeline for the requested feature — Fixture → Page Object → Spec — in sequence without stopping between steps.

## Steps

### 1. Capture the Feature Name

Extract the feature name from the user's prompt (e.g. "checkout", "profile", "search").
Derive:
- `featureName` — camelCase for file names (e.g. `checkout`)
- `FeatureName` — PascalCase for class names (e.g. `Checkout`)

---

### 2. Read Existing Context

Before writing anything, read these files:
- `cypress/fixtures/ui/users.json` — understand existing user roles
- `cypress/pages/InventoryPage.js` — POM style reference
- `cypress/e2e/ui/inventory/inventory.cy.js` — spec structure reference
- `cypress/support/utils/dataGenerator.js` — available Faker utilities

---

### 3. Generate Fixture

Create `cypress/fixtures/ui/<featureName>.json` with realistic static test data.

Rules:
- Include multiple named entries: `valid`, `invalid`, `edge` (or similar) to support varied scenarios
- Include all fields a spec test would need (form inputs, expected labels, error messages)
- Never call `dataGenerator.js` inside JSON — use static realistic values only

Example:
```json
{
  "valid": {
    "firstName": "John",
    "lastName": "Doe",
    "postalCode": "10001"
  },
  "missingFirstName": {
    "firstName": "",
    "lastName": "Doe",
    "postalCode": "10001"
  }
}
```

---

### 4. Generate Page Object

Create `cypress/pages/<FeatureName>Page.js`.

Rules:
- `selectors` object using `[data-test="..."]` attributes only
- Every method returns `this` for chaining
- Action methods: `visit()`, `enter<Field>(value)`, `click<Button>()`
- Assertion methods: `assert<State>()`, `assert<Field>Message(text)`
- Use `.clear().type(value)` for all inputs
- Export as `module.exports = new <FeatureName>Page()`
- No comments unless a selector workaround is non-obvious

---

### 5. Generate Cypress Spec

Create `cypress/e2e/ui/<featureName>/<featureName>.cy.js`.

Rules:
- Import the new POM from `cypress/pages/<FeatureName>Page.js`
- Load fixture via `cy.fixture('ui/<featureName>')`
- Use `cy.login()` inside `before()` for auth setup (not `beforeEach`)
- Load users via `cy.fixture('ui/users')` — never hardcode credentials
- Structure: `describe` → `context('Happy Path')` → `context('Negative / Edge Cases')`
- `it` names describe user-observable outcomes: `'should display error when postal code is missing'`
- No hardcoded waits — use Cypress retry-ability

---

### 6. Verify and Report

Confirm:
- Fixture path in spec matches the file created
- POM class import in spec matches the file created
- No existing files were overwritten without reading them first

Then report all files written and list every `it` block generated.

## Output Format

**Files created:**

| File | Description |
|---|---|
| `cypress/fixtures/ui/<featureName>.json` | Test data fixture |
| `cypress/pages/<FeatureName>Page.js` | Page Object Model |
| `cypress/e2e/ui/<featureName>/<featureName>.cy.js` | Test spec |

**Test scenarios generated:** list each `it` block title.

## Example

**User:** `/create-test-flow generate everything for the checkout page`

**Pipeline runs:**
1. Creates `cypress/fixtures/ui/checkout.json` — valid info, missing first name, missing postal code entries
2. Creates `cypress/pages/CheckoutPage.js` — `visit()`, `enterFirstName()`, `enterLastName()`, `enterPostalCode()`, `clickContinue()`, `assertErrorMessage(text)`
3. Creates `cypress/e2e/ui/checkout/checkout.cy.js` — 5 `it` blocks covering happy path + validation errors
