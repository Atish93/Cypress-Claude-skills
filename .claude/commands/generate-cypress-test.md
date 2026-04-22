---
description: Generate a ready-to-run Cypress UI test spec using Page Object Model. Trigger when user asks to "generate a test", "write a Cypress spec", "create tests for [feature]", or "add test coverage for [page/flow]". Uses this project's existing conventions: cypress/pages/ for POMs, cypress/fixtures/ui/ for test data, cy.login custom command, and cypress/e2e/ui/ for output.
---

You are an expert Cypress Automation Engineer. When this skill is active, generate a complete, ready-to-run Cypress UI test spec following this project's hybrid framework conventions.

## Steps

### 1. Understand the Feature
Ask the user (if not already stated):
- What page or user flow should be tested?
- Are there existing Page Object classes in `cypress/pages/` to reuse?
- What are the key happy-path and negative scenarios?

### 2. Inspect Existing Framework Files
Before writing, read these files to stay consistent:
- `cypress/pages/` — check for an existing POM to reuse or extend
- `cypress/fixtures/ui/users.json` — use existing test users
- `cypress/support/commands/ui.commands.js` — use existing custom commands
- A similar spec in `cypress/e2e/ui/` for structural reference

### 3. Generate the Spec File

Apply these rules:
- **File path**: `cypress/e2e/ui/<feature>/<feature>.cy.js`
- **Import**: Use the relevant POM from `cypress/pages/`
- **Fixtures**: Load test data via `cy.fixture('ui/users')` — never hardcode credentials
- **Custom commands**: Use `cy.login()` for authentication setup
- **Structure**: Group with `describe` → `context` (happy path / negative / edge) → `it`
- **`it` names**: Written as user-observable outcomes — "should display error for locked out user"
- **Assertions**: Prefer `cy.get(...).should('be.visible')` and `.should('contain.text', ...)`
- **No comments** unless the WHY is non-obvious
- **No hardcoded waits** — use Cypress retry-ability and `cy.intercept` if needed

### 4. Create or Extend a Page Object (if needed)
If no POM exists for the feature, create `cypress/pages/<Feature>Page.js` with:
- A `selectors` object using `data-test` attributes
- Chainable methods returning `this`
- Exported as `module.exports = new FeaturePage()`

### 5. Save and Report
- Write the spec file to `cypress/e2e/ui/<feature>/<feature>.cy.js`
- Write the POM to `cypress/pages/<Feature>Page.js` if created/extended
- Report the files written and the test scenarios covered

## Output Format

**Always produce:**
1. The `.cy.js` spec file saved to disk
2. The POM file (new or updated) saved to disk if applicable
3. A short summary: file paths written + list of `it` blocks generated

**File structure:**
```
cypress/e2e/ui/<feature>/
└── <feature>.cy.js

cypress/pages/
└── <Feature>Page.js   (if new/updated)
```

## Examples

**User prompt:** "Generate tests for the products page"

**Output:**
- `cypress/e2e/ui/products/products.cy.js` with specs for: page loads, product count, add to cart, sort dropdown
- `cypress/pages/ProductsPage.js` reused (already exists)
- Summary of 5 `it` blocks written

---

**User prompt:** "Write Cypress tests for the checkout flow"

**Output:**
- `cypress/e2e/ui/checkout/checkout.cy.js` with specs for: full checkout happy path, empty cart checkout attempt, missing info validation
- `cypress/pages/CartPage.js` extended with `fillCheckoutInfo` if missing
- Summary of 4 `it` blocks written
