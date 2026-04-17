class CartPage {
  selectors = {
    cartItems: '.cart_item',
    itemName: '.inventory_item_name',
    itemPrice: '.inventory_item_price',
    checkoutButton: '[data-test="checkout"]',
    continueShoppingButton: '[data-test="continue-shopping"]',
    removeButton: (slug) => `[data-test="remove-${slug}"]`,
    firstNameInput: '[data-test="firstName"]',
    lastNameInput: '[data-test="lastName"]',
    postalCodeInput: '[data-test="postalCode"]',
    continueButton: '[data-test="continue"]',
    finishButton: '[data-test="finish"]',
    confirmationHeader: '.complete-header',
  };

  assertOnCartPage() {
    cy.url().should('include', '/cart.html');
    return this;
  }

  getCartItems() {
    return cy.get(this.selectors.cartItems);
  }

  removeItem(productSlug) {
    cy.get(this.selectors.removeButton(productSlug)).click();
    return this;
  }

  checkout() {
    cy.get(this.selectors.checkoutButton).click();
    return this;
  }

  continueShopping() {
    cy.get(this.selectors.continueShoppingButton).click();
    return this;
  }

  fillCheckoutInfo(firstName, lastName, postalCode) {
    cy.get(this.selectors.firstNameInput).type(firstName);
    cy.get(this.selectors.lastNameInput).type(lastName);
    cy.get(this.selectors.postalCodeInput).type(postalCode);
    cy.get(this.selectors.continueButton).click();
    return this;
  }

  finishCheckout() {
    cy.get(this.selectors.finishButton).click();
    return this;
  }

  assertOrderConfirmed() {
    cy.get(this.selectors.confirmationHeader)
      .should('be.visible')
      .and('contain.text', 'Thank you for your order!');
    return this;
  }
}

module.exports = new CartPage();
