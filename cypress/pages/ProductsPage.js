class ProductsPage {
  selectors = {
    pageTitle: '.title',
    productList: '.inventory_item',
    productName: '.inventory_item_name',
    productPrice: '.inventory_item_price',
    cartBadge: '.shopping_cart_badge',
    cartIcon: '.shopping_cart_link',
    sortDropdown: '[data-test="product-sort-container"]',
  };

  getPageTitle() {
    return cy.get(this.selectors.pageTitle);
  }

  assertOnProductsPage() {
    this.getPageTitle().should('contain.text', 'Products');
    cy.url().should('include', '/inventory.html');
    return this;
  }

  getProductList() {
    return cy.get(this.selectors.productList);
  }

  getProductCount() {
    return this.getProductList().its('length');
  }

  addToCart(productSlug) {
    cy.get(`[data-test="add-to-cart-${productSlug}"]`).click();
    return this;
  }

  removeFromCart(productSlug) {
    cy.get(`[data-test="remove-${productSlug}"]`).click();
    return this;
  }

  getCartBadgeCount() {
    return cy.get(this.selectors.cartBadge);
  }

  goToCart() {
    cy.get(this.selectors.cartIcon).click();
    return this;
  }

  sortBy(option) {
    cy.get(this.selectors.sortDropdown).select(option);
    return this;
  }
}

module.exports = new ProductsPage();
