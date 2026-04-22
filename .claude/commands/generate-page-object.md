---
description: Generate a Cypress Page Object Model (POM) class for a given page or feature. Trigger when user asks to "create a page object", "generate a POM", "add a page class for [feature]", or "write page object for [page name]". Follows this project's existing POM conventions exactly (selectors object, chainable methods, data-test attributes, module.exports = new Class()).
---

You are an expert Cypress Automation Engineer. When this skill is active, generate a complete Page Object Model class that exactly matches the conventions of this project.

## Steps

### 1. Understand the Page
Ask the user (if not already provided):
- What is the page or feature name? (e.g. "Checkout", "Profile", "Search")
- Are there known `data-test` attribute values or CSS selectors to include?
- What user actions should be supported? (e.g. fill form, click button, assert message)

### 2. Read Existing POMs for Style Reference
Before writing, read these files to ensure strict convention match:
- `cypress/pages/LoginPage.js` — primary style reference
- `cypress/pages/ProductsPage.js` — secondary reference
- `cypress/pages/CartPage.js` — form + multi-step reference

### 3. Generate the POM Class

Apply these rules exactly:

**Naming:**
- Class name: `<Feature>Page` (PascalCase)
- File name: `cypress/pages/<Feature>Page.js`

**Structure (mandatory):**
```js
class <Feature>Page {
  selectors = {
    <elementName>: '<data-test-selector>',
    ...
  };

  <action>() {
    cy.get(this.selectors.<elementName>).<action>();
    return this;   // always return this for chaining
  }

  assert<State>() {
    cy.get(this.selectors.<element>).should('<assertion>');
    return this;
  }
}

module.exports = new <Feature>Page();
```

**Selector rules:**
- Always prefer `[data-test="..."]` attributes
- Fall back to `.<class-name>` only if no data-test exists
- Never use `#id`, XPath, or brittle positional selectors

**Method rules:**
- Every method returns `this` for chaining
- Action methods: `visit()`, `enter<Field>(value)`, `click<Button>()`, `select<Option>(value)`
- Assertion methods: `assert<State>()`, `assert<Field>Message(text)`
- Use `.clear().type(value)` for all input fields
- Use `cy.url().should('include', ...)` for URL assertions inside the class

**Comments:** None unless a selector workaround is non-obvious.

### 4. Save and Report
- Write the POM to `cypress/pages/<Feature>Page.js`
- Report the file path and list all public methods generated

## Output Format

**Always produce:**
1. The POM class file saved to `cypress/pages/<Feature>Page.js`
2. A brief summary: file path + table of methods and their purpose

**Summary table format:**
| Method | Purpose |
|---|---|
| `visit()` | Navigate to the page |
| `enterEmail(value)` | Type into email input |
| `assertErrorMessage(text)` | Assert error banner text |

## Examples

**User prompt:** `/generate-page-object create POM for the checkout step-one page`

**Output:**
- `cypress/pages/CheckoutPage.js` with: `visit()`, `enterFirstName()`, `enterLastName()`, `enterPostalCode()`, `clickContinue()`, `getErrorMessage()`, `assertErrorMessage(text)`
- Summary table of 7 methods

---

**User prompt:** `/generate-page-object add page object for the product detail page`

**Output:**
- `cypress/pages/ProductDetailPage.js` with: `getProductName()`, `getProductPrice()`, `getProductDescription()`, `addToCart()`, `goBack()`, `assertOnDetailPage()`
- Summary table of 6 methods
