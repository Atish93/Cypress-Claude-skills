/**
 * Generic API request command wrapping cy.request with sensible defaults.
 */
Cypress.Commands.add('apiRequest', (method, url, body = null, headers = {}) => {
  const options = {
    method,
    url,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    failOnStatusCode: false,
  };

  if (body) options.body = body;

  return cy.request(options);
});

/**
 * GET request shorthand.
 */
Cypress.Commands.add('apiGet', (url, headers = {}) => {
  return cy.apiRequest('GET', url, null, headers);
});

/**
 * POST request shorthand.
 */
Cypress.Commands.add('apiPost', (url, body, headers = {}) => {
  return cy.apiRequest('POST', url, body, headers);
});
