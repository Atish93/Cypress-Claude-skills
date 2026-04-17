import InventoryPage from '../../../pages/InventoryPage';
import CartPage from '../../../pages/CartPage';

describe('Inventory Page - UI Tests', () => {
  beforeEach(() => {
    cy.fixture('ui/users').then((users) => {
      cy.login(users.standard.username, users.standard.password);
    });
  });

  context('Page Load', () => {
    it('should display the inventory page after login', () => {
      InventoryPage.assertOnInventoryPage();
    });

    it('should display 6 products on the inventory page', () => {
      InventoryPage.getProductCount().should('eq', 6);
    });

    it('should display product names, descriptions, and prices', () => {
      InventoryPage.getProductList().each(($item) => {
        cy.wrap($item)
          .find('[data-test="inventory-item-name"]')
          .should('be.visible');
        cy.wrap($item)
          .find('[data-test="inventory-item-desc"]')
          .should('be.visible');
        cy.wrap($item)
          .find('[data-test="inventory-item-price"]')
          .should('be.visible');
      });
    });
  });

  context('Add and Remove from Cart', () => {
    it('should add a product to cart and show badge count', () => {
      InventoryPage.addToCart('sauce-labs-backpack');
      InventoryPage.getCartBadgeCount()
        .should('be.visible')
        .and('contain.text', '1');
    });

    it('should add multiple products and update cart badge count', () => {
      InventoryPage.addToCart('sauce-labs-backpack').addToCart(
        'sauce-labs-bike-light'
      );
      InventoryPage.getCartBadgeCount().should('contain.text', '2');
    });

    it('should remove a product from cart and hide badge when cart is empty', () => {
      InventoryPage.addToCart('sauce-labs-backpack');
      InventoryPage.getCartBadgeCount().should('contain.text', '1');
      InventoryPage.removeFromCart('sauce-labs-backpack');
      InventoryPage.getCartBadgeCount().should('not.exist');
    });
  });

  context('Sorting', () => {
    it('should sort products by name A to Z by default', () => {
      InventoryPage.assertActiveSortOption('Name (A to Z)');
      InventoryPage.assertSortedByNameAZ();
    });

    it('should sort products by name Z to A', () => {
      InventoryPage.sortBy('za').assertActiveSortOption('Name (Z to A)');
      InventoryPage.assertSortedByNameZA();
    });

    it('should sort products by price low to high', () => {
      InventoryPage.sortBy('lohi').assertActiveSortOption(
        'Price (low to high)'
      );
      InventoryPage.assertSortedByPriceAsc();
    });

    it('should sort products by price high to low', () => {
      InventoryPage.sortBy('hilo').assertActiveSortOption(
        'Price (high to low)'
      );
      InventoryPage.assertSortedByPriceDesc();
    });
  });

  context('Product Navigation', () => {
    it('should navigate to product detail page when product name is clicked', () => {
      InventoryPage.clickProductByName('Sauce Labs Backpack');
      cy.url().should('include', '/inventory-item.html');
    });

    it('should navigate to cart page when cart icon is clicked', () => {
      InventoryPage.goToCart();
      cy.url().should('include', '/cart.html');
    });
  });

  context('Cart Management', () => {
    it('should add multiple products to cart and update badge count', () => {
      InventoryPage.addToCart('sauce-labs-backpack')
        .addToCart('sauce-labs-bike-light')
        .addToCart('sauce-labs-bolt-t-shirt');
      InventoryPage.getCartBadgeCount().should('contain.text', '3');
    });

    it('should show all selected products when cart page is opened', () => {
      InventoryPage.addToCart('sauce-labs-backpack').addToCart(
        'sauce-labs-bike-light'
      );
      InventoryPage.goToCart();
      CartPage.assertOnCartPage();
      CartPage.getCartItems().should('have.length', 2);
      CartPage.getCartItems()
        .eq(0)
        .find(CartPage.selectors.itemName)
        .should('contain.text', 'Sauce Labs Backpack');
      CartPage.getCartItems()
        .eq(1)
        .find(CartPage.selectors.itemName)
        .should('contain.text', 'Sauce Labs Bike Light');
    });

    it('should remove all products from cart page and leave cart empty', () => {
      InventoryPage.addToCart('sauce-labs-backpack').addToCart(
        'sauce-labs-bike-light'
      );
      InventoryPage.goToCart();
      CartPage.assertOnCartPage()
        .removeItem('sauce-labs-backpack')
        .removeItem('sauce-labs-bike-light');
      CartPage.getCartItems().should('not.exist');
    });

    it('should go back to products page and add 5 products to cart', () => {
      InventoryPage.goToCart();
      CartPage.assertOnCartPage().continueShopping();
      InventoryPage.assertOnInventoryPage()
        .addToCart('sauce-labs-backpack')
        .addToCart('sauce-labs-bike-light')
        .addToCart('sauce-labs-bolt-t-shirt')
        .addToCart('sauce-labs-fleece-jacket')
        .addToCart('sauce-labs-onesie');
      InventoryPage.getCartBadgeCount().should('contain.text', '5');
    });

    it('should remove 2 products from cart and confirm they are no longer present', () => {
      InventoryPage.addToCart('sauce-labs-backpack')
        .addToCart('sauce-labs-bike-light')
        .addToCart('sauce-labs-bolt-t-shirt');
      InventoryPage.goToCart();
      CartPage.assertOnCartPage()
        .removeItem('sauce-labs-backpack')
        .removeItem('sauce-labs-bike-light');
      CartPage.getCartItems().should('have.length', 1);
      CartPage.getCartItems()
        .find(CartPage.selectors.itemName)
        .should('contain.text', 'Sauce Labs Bolt T-Shirt');
      cy.contains(CartPage.selectors.itemName, 'Sauce Labs Backpack').should(
        'not.exist'
      );
      cy.contains(CartPage.selectors.itemName, 'Sauce Labs Bike Light').should(
        'not.exist'
      );
    });
  });

  context('Burger Menu', () => {
    it('should open and close the sidebar menu', () => {
      InventoryPage.openMenu();
      cy.get('[data-test="inventory-sidebar-link"]').should('be.visible');
      InventoryPage.closeMenu();
      cy.get('[data-test="inventory-sidebar-link"]').should('not.be.visible');
    });

    it('should log out via the sidebar menu', () => {
      InventoryPage.openMenu().clickLogout();
      cy.url().should('include', '/');
      cy.get('[data-test="login-button"]').should('be.visible');
    });

    it('should reset app state and clear cart via sidebar menu', () => {
      InventoryPage.addToCart('sauce-labs-backpack');
      InventoryPage.getCartBadgeCount().should('contain.text', '1');
      InventoryPage.openMenu().clickResetApp();
      InventoryPage.getCartBadgeCount().should('not.exist');
    });
  });
});
