# Cypress Claude Skills — Hybrid Automation Framework

A scalable Cypress automation framework for UI and API testing, built using the **Page Object Model (POM)** pattern and powered by **Claude AI Skills** for code generation, debugging, and infrastructure upgrades.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running Tests](#running-tests)
- [Framework Architecture](#framework-architecture)
  - [Page Object Model](#page-object-model)
  - [Custom Commands](#custom-commands)
  - [Fixtures](#fixtures)
  - [Reporting](#reporting)
- [Claude AI Skills](#claude-ai-skills)
  - [create-test-flow](#create-test-flow)
  - [generate-cypress-test](#generate-cypress-test)
  - [generate-page-object](#generate-page-object)
  - [generate-fixture](#generate-fixture)
  - [generate-api-test](#generate-api-test)
  - [debug-cypress-test](#debug-cypress-test)
  - [cypress-infra-upgrade](#cypress-infra-upgrade)
  - [git-push-pr](#git-push-pr)

---

## Project Overview

This is a **hybrid Cypress framework** that covers both:

- **UI Testing** — end-to-end browser tests using Page Object Model
- **API Testing** — HTTP-level tests using custom `cy.apiRequest()` commands

The framework is designed to scale across multiple pages and test flows without duplicating code. All element selectors live in page classes, all test data lives in fixtures, and all reusable logic lives in custom commands.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Cypress](https://www.cypress.io/) | Test runner (UI + API) |
| [@faker-js/faker](https://fakerjs.dev/) | Dynamic test data generation |
| [cypress-mochawesome-reporter](https://github.com/LironEr/cypress-mochawesome-reporter) | HTML test reports |
| [dotenv](https://github.com/motdotla/dotenv) | Environment variable management |
| [Claude Code](https://claude.ai/code) | AI-powered skill automation |

---

## Project Structure

```
cypress-claude-skills/
├── .claude/
│   ├── commands/                        # Claude AI slash-command skills
│   │   ├── create-test-flow.md          # Orchestrator: fixture → POM → spec pipeline
│   │   ├── generate-cypress-test.md     # Generate UI test spec
│   │   ├── generate-page-object.md      # Generate Page Object Model class
│   │   ├── generate-fixture.md          # Generate JSON test data fixture
│   │   ├── generate-api-test.md         # Generate API test spec
│   │   ├── debug-cypress-test.md        # Diagnose and fix failing tests
│   │   ├── cypress-infra-upgrade.md     # Upgrade framework infrastructure
│   │   └── git-push-pr.md              # Branch → commit → push → PR workflow
│   ├── scripts/
│   │   └── cypress-failure-check.sh     # PostToolUse hook: auto-detect test failures
│   └── settings.json                    # Hook configuration
├── cypress/
│   ├── e2e/
│   │   ├── ui/
│   │   │   ├── login/
│   │   │   │   └── login.cy.js           # Login flow UI tests
│   │   │   ├── inventory/
│   │   │   │   └── inventory.cy.js       # Inventory + cart UI tests
│   │   │   └── checkout/
│   │   │       └── checkout.cy.js        # Checkout flow UI tests
│   │   └── api/
│   │       └── auth/
│   │           └── auth.api.cy.js        # HTTP availability + response tests
│   ├── fixtures/
│   │   ├── ui/
│   │   │   ├── users.json               # Test user credentials by role
│   │   │   └── checkout.json            # Checkout form test data
│   │   └── api/
│   │       └── endpoints.json           # API endpoint definitions
│   ├── pages/
│   │   ├── LoginPage.js                 # Login page POM
│   │   ├── InventoryPage.js             # Inventory/products page POM
│   │   ├── CartPage.js                  # Cart page POM
│   │   ├── CheckoutPage.js              # Checkout flow POM (step 1, 2, complete)
│   │   └── ProductsPage.js              # Products page POM
│   ├── support/
│   │   ├── e2e.js                       # Global support file (imports, hooks)
│   │   ├── commands/
│   │   │   ├── ui.commands.js           # UI custom commands (login, etc.)
│   │   │   └── api.commands.js          # API custom commands (apiRequest, etc.)
│   │   └── utils/
│   │       ├── apiHelper.js             # HTTP helper (get, post, put, delete)
│   │       └── dataGenerator.js         # Faker.js data generators
│   └── reports/                         # Generated test reports (gitignored)
├── .env                                 # Local credentials (gitignored)
├── .env.example                         # Template for required env vars
├── cypress.config.js                    # Cypress configuration
└── package.json
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone git@github.com:Atish93/Cypress-Claude-skills.git
cd Cypress-Claude-skills
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

```env
BASE_URL=https://www.saucedemo.com/
USERNAME=standard_user
PASSWORD=secret_sauce
```

> `.env` is gitignored and never committed.

---

## Running Tests

| Command | Description |
|---|---|
| `npm run open` | Open Cypress interactive runner |
| `npm run test:ui` | Run all UI specs headlessly with reporting |
| `npm run test:api` | Run all API specs headlessly with reporting |
| `npm run test:all` | Run all specs (UI + API) headlessly |
| `npm run report:merge` | Merge individual JSON reports into one |
| `npm run report:generate` | Generate final HTML report from merged JSON |

---

## Framework Architecture

### Page Object Model

Every page in the application has a corresponding class in `cypress/pages/`. Each class:

- Stores all element selectors in a `selectors` object using `[data-test="..."]` attributes
- Exposes chainable action methods (`enterUsername()`, `clickLogin()`, `addToCart()`)
- Exposes assertion methods (`assertOnInventoryPage()`, `assertErrorMessage()`)
- Is exported as a singleton (`module.exports = new InventoryPage()`)

**Example usage in a test:**

```js
import InventoryPage from '../../../pages/InventoryPage';

InventoryPage.addToCart('sauce-labs-backpack');
InventoryPage.getCartBadgeCount().should('contain.text', '1');
```

### Custom Commands

Defined in `cypress/support/commands/`:

| Command | File | Description |
|---|---|---|
| `cy.login(username, password)` | `ui.commands.js` | Full UI login flow |
| `cy.loginByRole(role)` | `ui.commands.js` | Login using a named role from `users.json` |
| `cy.assertUrl(path)` | `ui.commands.js` | Assert current URL contains path |
| `cy.addToCartById(id)` | `ui.commands.js` | Add product to cart by data-test ID |
| `cy.apiRequest(method, url, body, headers)` | `api.commands.js` | Generic HTTP request wrapper |
| `cy.apiGet(url, headers)` | `api.commands.js` | Shorthand GET request |
| `cy.apiPost(url, body, headers)` | `api.commands.js` | Shorthand POST request |

**Example usage:**

```js
// Login with a specific role
cy.loginByRole('standard');

// Login with raw credentials
cy.login('standard_user', 'secret_sauce');

// API request
cy.apiGet('/api/products').then((response) => {
  expect(response.status).to.eq(200);
});
```

### Fixtures

Test data lives in `cypress/fixtures/` and is loaded via `cy.fixture()`:

**`cypress/fixtures/ui/users.json`** — user roles for login:

```json
{
  "standard":           { "username": "standard_user",          "password": "secret_sauce" },
  "locked":             { "username": "locked_out_user",         "password": "secret_sauce" },
  "problem":            { "username": "problem_user",            "password": "secret_sauce" },
  "performance_glitch": { "username": "performance_glitch_user", "password": "secret_sauce" },
  "invalid":            { "username": "invalid_user",            "password": "wrong_password" }
}
```

**Loading in a test:**

```js
cy.fixture('ui/users').then((users) => {
  cy.login(users.standard.username, users.standard.password);
});
```

### Reporting

Tests produce [Mochawesome](https://github.com/adamgruber/mochawesome) HTML reports:

```bash
# 1. Run tests (generates per-spec JSON files)
npm run test:all

# 2. Merge all JSON reports
npm run report:merge

# 3. Generate final HTML report
npm run report:generate

# Open the report
open cypress/reports/html/report.html
```

---

## Claude AI Skills

This project uses **Claude Code** with custom skills to automate repetitive framework tasks. Skills are invoked via slash commands inside the Claude Code terminal.

### create-test-flow

Orchestrator skill that runs the **full test creation pipeline in one command** — fixture → Page Object → spec — all wired together for a given feature. Use this instead of running the three generation skills separately.

**Trigger phrases:** "create test flow for [feature]", "generate everything for [page]", "scaffold tests for [feature]", "build full test suite for [page]"

**Usage:**

```
/create-test-flow generate everything for the checkout page
/create-test-flow scaffold tests for the profile page
```

**Pipeline it runs (in sequence):**

| Step | Output |
|---|---|
| 1 | `cypress/fixtures/ui/<feature>.json` — test data with valid, invalid, edge entries |
| 2 | `cypress/pages/<Feature>Page.js` — POM with selectors, actions, assertions |
| 3 | `cypress/e2e/ui/<feature>/<feature>.cy.js` — spec with happy path + negative cases |

All three files are consistent — fixture field names match POM method params, POM imports match spec imports.

---

### generate-cypress-test

Generates a complete, ready-to-run Cypress UI spec using the project's POM and fixture conventions.

**Trigger phrases:** "generate a test", "write a Cypress spec", "create tests for [feature]", "add test coverage for [page/flow]"

**Usage:**

```
/generate-cypress-test create tests for the checkout flow
/generate-cypress-test add test coverage for the login error states
```

**What it produces:**
- A spec file at `cypress/e2e/ui/<feature>/<feature>.cy.js`
- Uses existing POMs from `cypress/pages/`
- Uses `cy.login()` for auth setup
- Loads test data from `cypress/fixtures/ui/users.json`
- Groups tests with `describe` → `context` → `it`

---

### generate-page-object

Generates a Page Object Model class for a given page following this project's exact conventions.

**Trigger phrases:** "create a page object", "generate a POM", "add a page class for [feature]", "write page object for [page name]"

**Usage:**

```
/generate-page-object create POM for the checkout page
/generate-page-object add page object for the product detail page
```

**What it produces:**
- A class file at `cypress/pages/<Feature>Page.js`
- `selectors` object using `[data-test="..."]` attributes
- Chainable action + assertion methods returning `this`
- Exported as `module.exports = new FeaturePage()`

---

### generate-fixture

Generates a JSON fixture file with realistic test data using the project's `dataGenerator.js` Faker utilities.

**Trigger phrases:** "create a fixture", "generate test data for [feature]", "add fixture for [page/flow]", "create mock data for [entity]"

**Usage:**

```
/generate-fixture create fixture for checkout user info
/generate-fixture generate test data for product search
```

**What it produces:**
- A fixture file at `cypress/fixtures/ui/<feature>.json` (UI data)
- Or `cypress/fixtures/api/<feature>.json` (API payloads)
- Multiple data entries to support varied test scenarios

---

### generate-api-test

Generates a Cypress API test spec for a given endpoint using the project's `cy.apiRequest()` command and `apiHelper` utility.

**Trigger phrases:** "generate API tests", "write API spec for [endpoint]", "create API test for [method] [url]", "test this endpoint"

**Usage:**

```
/generate-api-test write API spec for GET /api/products
/generate-api-test create API test for POST /api/login
```

**What it produces:**
- A spec at `cypress/e2e/api/<resource>/<resource>.api.cy.js`
- Happy path, error cases, schema validation, and response time assertions
- Uses `cy.apiRequest()` custom command

---

### debug-cypress-test

Diagnoses and fixes a failing Cypress test. Auto-triggers when you paste an error, stack trace, or screenshot of a Cypress failure.

**Trigger phrases:** "test is failing", "AssertionError", "timed out", "cy.get() failed", "expected to find element", or paste any Cypress error output

**Usage:**

```
/debug-cypress-test
```

Then paste the error message or share a screenshot. The skill will:
1. Read the failing spec and related POM
2. Identify the root cause
3. Write the fix directly to disk

---

### cypress-infra-upgrade

Applies infrastructure improvements to the framework — login flow, config, global hooks, and support files — **without touching existing test specs**.

**Trigger phrases:** "improve scalability", "upgrade login flow", "add cy.session", "add hooks", "screenshot on failure", "add loginByRole", "make login faster", "setup node events"

**Usage:**

```
/cypress-infra-upgrade make login faster using session caching
/cypress-infra-upgrade add screenshot on failure globally
/cypress-infra-upgrade remove hardcoded credentials from config
/cypress-infra-upgrade add loginByRole command
```

**Scope — only modifies:**
- `cypress.config.js`
- `cypress/support/e2e.js`
- `cypress/support/commands/*.js`
- `cypress/pages/*.js`
- `cypress/fixtures/`

**Never modifies** `cypress/e2e/**/*.cy.js` test specs.

---

### git-push-pr

Full Git workflow automation — creates a feature branch, stages changes, commits with a conventional message, pushes to origin, and opens a pull request against `main`. Force push is permanently blocked.

**Trigger phrases:** "push my changes", "create a branch and push", "commit and push to github", "open a PR", "save my work to github", "create pull request"

**Usage:**

```
/git-push-pr push my checkout changes — branch checkout-tests, message "add checkout page tests"
/git-push-pr save my work — branch login-fixes, message "fix login error assertions"
```

**Pipeline it runs:**

| Step | Action |
|---|---|
| 1 | Validates branch name and commit message — asks if missing |
| 2 | Checks git state — guards against clean tree, duplicate branches, existing `feat/*` branch |
| 3 | Shows file list and **waits for your confirmation** before staging |
| 4 | Creates `feat/<branch>`, stages files, commits with `feat: <message>` |
| 5 | Pushes to `origin/feat/<branch>` — standard push only |
| 6 | Opens PR against `main` via `gh` CLI or prints the GitHub URL |

**Safety rules always enforced:**
- `--force` and `--force-with-lease` are **never used** under any circumstance
- `.env`, `*.key`, `*credentials*` files are **auto-skipped**
- Pre-commit hooks are **never bypassed** (`--no-verify` blocked)
- Always **confirms file list** before committing

> **Tip:** Install `gh` CLI (`brew install gh && gh auth login`) to get full automated PR creation with title, summary, and test plan pre-filled.

---

## Contributing

1. Create a new branch for your feature/fix
2. Add page objects in `cypress/pages/` for any new pages
3. Add test data in `cypress/fixtures/` — never hardcode in specs
4. Write specs in `cypress/e2e/ui/` or `cypress/e2e/api/`
5. Run `npm run test:all` before pushing
