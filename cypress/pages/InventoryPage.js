class InventoryPage {
  selectors = {
    pageTitle: '[data-test="title"]',
    inventoryContainer: '[data-test="inventory-container"]',
    inventoryList: '[data-test="inventory-list"]',
    productItem: '[data-test="inventory-item"]',
    productName: '[data-test="inventory-item-name"]',
    productDesc: '[data-test="inventory-item-desc"]',
    productPrice: '[data-test="inventory-item-price"]',
    sortDropdown: '[data-test="product-sort-container"]',
    activeOption: '[data-test="active-option"]',
    cartIcon: '[data-test="shopping-cart-link"]',
    cartBadge: '[data-test="shopping-cart-badge"]',
    // The transparent overlay button receives clicks; [data-test="open-menu"] is on the img beneath it
    hamburgerMenu: '#react-burger-menu-btn',
    // Transparent overlay button receives clicks; [data-test="close-menu"] is on the img beneath it
    closeMenuBtn: '#react-burger-cross-btn',
    allItemsLink: '[data-test="inventory-sidebar-link"]',
    aboutLink: '[data-test="about-sidebar-link"]',
    logoutLink: '[data-test="logout-sidebar-link"]',
    resetLink: '[data-test="reset-sidebar-link"]',
    productTitleLink: (id) => `[data-test="item-${id}-title-link"]`,
  };

  visit() {
    cy.visit('/inventory.html');
    return this;
  }

  goToCart() {
    cy.get(this.selectors.cartIcon).click();
    return this;
  }

  getPageTitle() {
    return cy.get(this.selectors.pageTitle);
  }

  getProductList() {
    return cy.get(this.selectors.productItem);
  }

  getProductCount() {
    return this.getProductList().its('length');
  }

  getCartBadgeCount() {
    return cy.get(this.selectors.cartBadge);
  }

  getProductDesc(productName) {
    return cy.contains(this.selectors.productName, productName)
      .closest('[data-test="inventory-item"]')
      .find(this.selectors.productDesc);
  }

  addToCart(productSlug) {
    cy.get(`[data-test="add-to-cart-${productSlug}"]`).click();
    return this;
  }

  removeFromCart(productSlug) {
    cy.get(`[data-test="remove-${productSlug}"]`).click();
    return this;
  }

  clickProductByName(productName) {
    cy.contains(this.selectors.productName, productName).click();
    return this;
  }

  clickProductById(id) {
    cy.get(this.selectors.productTitleLink(id)).click();
    return this;
  }

  sortBy(option) {
    cy.get(this.selectors.sortDropdown).select(option);
    return this;
  }

  assertOnInventoryPage() {
    cy.url().should('include', '/inventory.html');
    this.getPageTitle().should('contain.text', 'Products');
    return this;
  }

  assertActiveSortOption(text) {
    cy.get(this.selectors.activeOption).should('have.text', text);
    return this;
  }

  assertSortedByPriceAsc() {
    cy.get(this.selectors.productPrice).then(($prices) => {
      const prices = [...$prices].map((el) => parseFloat(el.innerText.replace('$', '')));
      prices.forEach((price, i) => {
        if (i > 0) expect(price).to.be.gte(prices[i - 1]);
      });
    });
    return this;
  }

  assertSortedByPriceDesc() {
    cy.get(this.selectors.productPrice).then(($prices) => {
      const prices = [...$prices].map((el) => parseFloat(el.innerText.replace('$', '')));
      prices.forEach((price, i) => {
        if (i > 0) expect(price).to.be.lte(prices[i - 1]);
      });
    });
    return this;
  }

  assertSortedByNameAZ() {
    cy.get(this.selectors.productName).then(($names) => {
      const names = [...$names].map((el) => el.innerText);
      expect(names).to.deep.equal([...names].sort());
    });
    return this;
  }

  assertSortedByNameZA() {
    cy.get(this.selectors.productName).then(($names) => {
      const names = [...$names].map((el) => el.innerText);
      expect(names).to.deep.equal([...names].sort().reverse());
    });
    return this;
  }

  openMenu() {
    cy.get(this.selectors.hamburgerMenu).click();
    return this;
  }

  closeMenu() {
    cy.get(this.selectors.closeMenuBtn).click();
    return this;
  }

  clickAllItems() {
    cy.get(this.selectors.allItemsLink).click();
    return this;
  }

  clickAbout() {
    cy.get(this.selectors.aboutLink).click();
    return this;
  }

  clickLogout() {
    cy.get(this.selectors.logoutLink).click();
    return this;
  }

  clickResetApp() {
    cy.get(this.selectors.resetLink).click();
    return this;
  }
}

module.exports = new InventoryPage();
