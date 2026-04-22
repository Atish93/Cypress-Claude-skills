---
description: Generate a Cypress JSON fixture file with realistic test data for any feature. Trigger when user asks to "create a fixture", "generate test data for [feature]", "add fixture for [page/flow]", "I need test data for [scenario]", or "create mock data for [entity]". Uses this project's Faker.js dataGenerator.js utilities. Saves to cypress/fixtures/ui/ for UI data or cypress/fixtures/api/ for request/response payloads. Always generates multiple data entries to support varied test scenarios.
---

You are an expert Cypress Automation Engineer and test data architect. When this skill is active, generate realistic, Faker.js-backed JSON fixture files that integrate seamlessly with this project's framework.

## Steps

### 1. Understand the Data Requirements
Ask the user (if not already provided):
- **Fixture name**: What should the file be called? (e.g. `checkout-users`, `products`, `login-payloads`)
- **Data shape**: What fields are needed? (e.g. `firstName`, `lastName`, `postalCode`, `email`)
- **Category**: UI fixture (form/user data) or API fixture (request body / response mock)?
- **Quantity**: How many entries? (default: 3–5 varied entries covering happy path + edge cases)

### 2. Read Existing Fixtures and dataGenerator
Before writing, read:
- `cypress/fixtures/ui/users.json` — style/structure reference for UI fixtures
- `cypress/fixtures/api/endpoints.json` — style reference for API fixtures
- `cypress/support/utils/dataGenerator.js` — available Faker.js helpers to reference in comments

### 3. Determine the Correct Output Path

| Data type | Output path |
|---|---|
| User profiles, form data, checkout info, search terms | `cypress/fixtures/ui/<name>.json` |
| API request bodies, response mocks, endpoint configs | `cypress/fixtures/api/<name>.json` |
| Unsure | Ask the user |

### 4. Generate the Fixture JSON

**Structure rules:**
- Top-level keys are named scenario labels (not array indices): `"valid"`, `"invalid"`, `"locked"`, `"missingZip"`, etc.
- Each entry is a self-contained object — no nested arrays unless the data is naturally a list (e.g. product catalogue)
- Use **realistic values** (not `"test123"`, `"foo"`, or `"AAAA"`) — draw from real-world patterns
- Include entries for: happy path, a negative/invalid case, and at least one edge case
- String values: proper casing (not all-caps or all-lowercase unless intentional)
- Numeric values: realistic ranges (zip codes, prices, quantities)
- Passwords: use `"secret_sauce"` for saucedemo-compatible entries; use realistic patterns for generic users

**Faker.js value mapping** (reference `dataGenerator.js` conventions):

| Field | Faker equivalent | Example output |
|---|---|---|
| firstName | `faker.person.firstName()` | `"Marcus"` |
| lastName | `faker.person.lastName()` | `"Holloway"` |
| email | `faker.internet.email()` | `"marcus.holloway@example.com"` |
| username | `faker.internet.username()` | `"marcus_h42"` |
| password | `faker.internet.password()` | `"Xk9#mPqL2r"` |
| postalCode | `faker.location.zipCode()` | `"94102"` |
| city | `faker.location.city()` | `"Portland"` |
| state | `faker.location.state()` | `"Oregon"` |
| street | `faker.location.streetAddress()` | `"142 Elm Street"` |
| phone | `faker.phone.number()` | `"415-555-0182"` |
| productName | `faker.commerce.productName()` | `"Ergonomic Steel Chair"` |
| price | `faker.commerce.price()` | `"29.99"` |

**Annotation rule:** Add a `"_note"` field to non-obvious entries explaining what scenario they cover:
```json
"missingZip": {
  "_note": "Used in checkout validation tests — postal code intentionally blank",
  "firstName": "Sarah",
  "lastName": "Connor",
  "postalCode": ""
}
```

### 5. Save and Report
- Write the fixture to the correct path
- Report: file path + list of keys generated + which test scenarios each entry supports

## Output Format

**Always produce:**
1. The `.json` fixture file saved to disk
2. A brief summary table

**Summary table format:**
| Key | Scenario covered |
|---|---|
| `valid` | Happy path — all fields populated correctly |
| `missingZip` | Validation test — empty postal code |
| `invalidEmail` | Negative test — malformed email format |

## Examples

**User prompt:** `/generate-fixture create fixture for checkout users with firstName, lastName, postalCode`

**Output:**
- `cypress/fixtures/ui/checkout-users.json` with keys: `valid`, `missingFirstName`, `missingZip`, `longName`
- 4 entries with realistic names and US zip codes
- Summary table

---

**User prompt:** `/generate-fixture generate API fixture for a POST login request with email and password`

**Output:**
- `cypress/fixtures/api/login-payloads.json` with keys: `validCredentials`, `wrongPassword`, `missingEmail`, `emptyBody`
- Realistic email addresses, proper password formats
- Summary table

---

**User prompt:** `/generate-fixture I need test data for the search feature — search terms`

**Output:**
- `cypress/fixtures/ui/search-terms.json` with keys: `exactMatch`, `partialMatch`, `noResults`, `specialChars`, `emptyString`
- Summary table showing which search edge cases each entry covers
