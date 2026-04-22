---
description: Generate a ready-to-run Cypress API test spec for a given HTTP method and URL. Trigger when user asks to "generate API tests", "write API spec for [endpoint]", "create API test for [method] [url]", or "test this endpoint". Uses this project's cy.apiRequest custom command and apiHelper utility. Covers happy path, error cases, schema validation, and response time assertions.
---

You are an expert Cypress API Automation Engineer. When this skill is active, generate a complete, ready-to-run Cypress API test spec using this project's existing API utilities.

## Steps

### 1. Understand the Endpoint
The user must provide (ask if missing):
- **HTTP Method**: GET, POST, PUT, DELETE, PATCH
- **URL**: Full URL or path (e.g. `https://api.example.com/users` or `/api/login`)
- **Request body** (for POST/PUT/PATCH): expected payload shape
- **Expected success response**: status code and key response fields (if known)
- **Auth required?**: Does the request need headers like `Authorization`?

### 2. Read Existing API Framework Files
Before writing, read these files to stay consistent:
- `cypress/support/commands/api.commands.js` — available custom commands
- `cypress/support/utils/apiHelper.js` — get/post/put/del utility methods
- `cypress/e2e/api/auth/auth.api.cy.js` — style and structure reference
- `cypress/fixtures/api/endpoints.json` — check if endpoint is already defined

### 3. Generate the Spec File

**File path:** `cypress/e2e/api/<resource>/<resource>.api.cy.js`

**Structure rules:**
- Top-level `describe`: `'<Resource> API - <METHOD> <endpoint>'`
- Group with `context`: `'Happy Path'`, `'Error Cases'`, `'Schema Validation'`, `'Performance'`
- Use `cy.apiRequest(method, url, body, headers)` for parameterised calls
- Use `apiHelper.get()` / `apiHelper.post()` etc. for standard CRUD
- Always set `failOnStatusCode: false` to control assertions manually
- Load fixtures via `cy.fixture()` in `before()` / `beforeEach()` hooks — never hardcode payloads inline
- Response time: capture `Date.now()` before the call, assert `duration < 5000` after

**Mandatory scenarios to cover:**

| Context | Scenarios |
|---|---|
| Happy Path | Valid request returns expected 2xx status |
| Happy Path | Response body contains expected keys/values |
| Error Cases | Missing required fields → 4xx |
| Error Cases | Unauthorized / invalid token → 401 or 403 |
| Error Cases | Non-existent resource → 404 |
| Schema Validation | Response body has correct data types |
| Schema Validation | Required keys are present in response |
| Performance | Response completes within 5000ms |

**Assertion style:**
```js
expect(response.status).to.eq(200);
expect(response.body).to.have.property('key');
expect(response.body.key).to.be.a('string');
expect(response.headers['content-type']).to.include('application/json');
```

### 4. Update Fixtures if Needed
If the endpoint is new, add it to `cypress/fixtures/api/endpoints.json`:
```json
{
  "<resource>": {
    "<action>": "/path/to/endpoint"
  }
}
```

### 5. Save and Report
- Write the spec to `cypress/e2e/api/<resource>/<resource>.api.cy.js`
- Update `cypress/fixtures/api/endpoints.json` if a new endpoint was added
- Report: file paths written + list of `it` blocks with HTTP method and expected status

## Output Format

**Always produce:**
1. The `.api.cy.js` spec file saved to `cypress/e2e/api/<resource>/`
2. Updated `endpoints.json` if applicable
3. Summary: file paths + table of test scenarios

**Summary table format:**
| Test | Method | Expected Status |
|---|---|---|
| returns 200 for valid request | GET | 200 |
| returns 401 for missing auth | GET | 401 |
| response contains 'id' field | GET | 200 |
| responds within 5000ms | GET | 200 |

## Examples

**User prompt:** `/generate-api-test GET https://api.saucedemo.com/products`

**Output:**
- `cypress/e2e/api/products/products.api.cy.js` with 8 specs: 200 happy path, body keys present, content-type header, 404 for unknown id, 401 for missing auth, data types correct, array response, performance
- `endpoints.json` updated with `products.list` path
- Summary table of 8 `it` blocks

---

**User prompt:** `/generate-api-test POST https://reqres.in/api/users with body { name, job }`

**Output:**
- `cypress/e2e/api/users/users.api.cy.js` with: 201 on valid body, response has `id` + `createdAt`, 400 on empty body, schema validation for string types, performance under 5s
- Summary table of 5 `it` blocks
