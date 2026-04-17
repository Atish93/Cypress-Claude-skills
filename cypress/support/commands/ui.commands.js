Cypress.Commands.add('login', (username, password) => {
  cy.visit('/');
  cy.get('[data-test="username"]').clear().type(username);
  cy.get('[data-test="password"]').clear().type(password);
  cy.get('[data-test="login-button"]').click();
});

/**
 * Assert the current page URL contains the given path segment.
 */
Cypress.Commands.add('assertUrl', (path) => {
  cy.url().should('include', path);
});

/**
 * Add a product to cart by its data-test attribute value.
 */
Cypress.Commands.add('addToCartById', (dataTestId) => {
  cy.get(`[data-test="add-to-cart-${dataTestId}"]`).click();
});
