const BASE_URL = Cypress.env('BASE_URL') || Cypress.config('baseUrl');

const apiHelper = {
  get(endpoint, options = {}) {
    return cy.request({
      method: 'GET',
      url: `${BASE_URL}${endpoint}`,
      failOnStatusCode: false,
      ...options,
    });
  },

  post(endpoint, body, options = {}) {
    return cy.request({
      method: 'POST',
      url: `${BASE_URL}${endpoint}`,
      body,
      headers: { 'Content-Type': 'application/json' },
      failOnStatusCode: false,
      ...options,
    });
  },

  put(endpoint, body, options = {}) {
    return cy.request({
      method: 'PUT',
      url: `${BASE_URL}${endpoint}`,
      body,
      headers: { 'Content-Type': 'application/json' },
      failOnStatusCode: false,
      ...options,
    });
  },

  del(endpoint, options = {}) {
    return cy.request({
      method: 'DELETE',
      url: `${BASE_URL}${endpoint}`,
      failOnStatusCode: false,
      ...options,
    });
  },
};

module.exports = apiHelper;
