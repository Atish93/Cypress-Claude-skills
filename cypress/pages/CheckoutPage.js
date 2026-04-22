class CheckoutPage {
  selectors = {
    firstNameInput: '[data-test="firstName"]',
    lastNameInput: '[data-test="lastName"]',
    postalCodeInput: '[data-test="postalCode"]',
    continueButton: '[data-test="continue"]',
    cancelButton: '[data-test="cancel"]',
    errorMessage: '[data-test="error"]',
    summarySubtotal: '[data-test="subtotal-label"]',
    summaryTax: '[data-test="tax-label"]',
    summaryTotal: '[data-test="total-label"]',
    finishButton: '[data-test="finish"]',
    completeHeader: '[data-test="complete-header"]',
    backToProductsButton: '[data-test="back-to-products"]',
  };

  enterFirstName(value) {
    const field = cy.get(this.selectors.firstNameInput).clear();
    if (value) field.type(value);
    return this;
  }

  enterLastName(value) {
    const field = cy.get(this.selectors.lastNameInput).clear();
    if (value) field.type(value);
    return this;
  }

  enterPostalCode(value) {
    const field = cy.get(this.selectors.postalCodeInput).clear();
    if (value) field.type(value);
    return this;
  }

  fillInfo(firstName, lastName, postalCode) {
    return this.enterFirstName(firstName).enterLastName(lastName).enterPostalCode(postalCode);
  }

  clickContinue() {
    cy.get(this.selectors.continueButton).click();
    return this;
  }

  clickCancel() {
    cy.get(this.selectors.cancelButton).click();
    return this;
  }

  clickFinish() {
    cy.get(this.selectors.finishButton).click();
    return this;
  }

  clickBackToProducts() {
    cy.get(this.selectors.backToProductsButton).click();
    return this;
  }

  assertOnStepOnePage() {
    cy.url().should('include', '/checkout-step-one.html');
    return this;
  }

  assertOnStepTwoPage() {
    cy.url().should('include', '/checkout-step-two.html');
    return this;
  }

  assertOnCompletePage() {
    cy.url().should('include', '/checkout-complete.html');
    return this;
  }

  assertErrorMessage(text) {
    cy.get(this.selectors.errorMessage).should('be.visible').and('contain.text', text);
    return this;
  }

  assertSummaryVisible() {
    cy.get(this.selectors.summarySubtotal).should('be.visible');
    cy.get(this.selectors.summaryTax).should('be.visible');
    cy.get(this.selectors.summaryTotal).should('be.visible');
    return this;
  }

  assertOrderConfirmed() {
    cy.get(this.selectors.completeHeader)
      .should('be.visible')
      .and('contain.text', 'Thank you for your order!');
    return this;
  }
}

module.exports = new CheckoutPage();
