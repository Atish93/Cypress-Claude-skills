import InventoryPage from '../../../pages/InventoryPage';
import CartPage from '../../../pages/CartPage';
import CheckoutPage from '../../../pages/CheckoutPage';

describe('Checkout - UI Tests', () => {
  beforeEach(() => {
    cy.fixture('ui/users').then((users) => {
      cy.login(users.standard.username, users.standard.password);
    });
    InventoryPage.addToCart('sauce-labs-backpack');
    InventoryPage.goToCart();
    CartPage.checkout();
    CheckoutPage.assertOnStepOnePage();
  });

  context('Happy Path', () => {
    it('should complete full checkout and display order confirmation', () => {
      cy.fixture('ui/checkout').then((data) => {
        CheckoutPage.fillInfo(data.valid.firstName, data.valid.lastName, data.valid.postalCode)
          .clickContinue();
        CheckoutPage.assertOnStepTwoPage()
          .assertSummaryVisible()
          .clickFinish();
        CheckoutPage.assertOnCompletePage()
          .assertOrderConfirmed();
      });
    });

    it('should display subtotal, tax, and total on order summary page', () => {
      cy.fixture('ui/checkout').then((data) => {
        CheckoutPage.fillInfo(data.valid.firstName, data.valid.lastName, data.valid.postalCode)
          .clickContinue();
        CheckoutPage.assertOnStepTwoPage().assertSummaryVisible();
      });
    });

    it('should navigate back to cart when cancel is clicked on step one', () => {
      CheckoutPage.clickCancel();
      cy.url().should('include', '/cart.html');
    });

    it('should return to inventory after completing checkout and clicking back to products', () => {
      cy.fixture('ui/checkout').then((data) => {
        CheckoutPage.fillInfo(data.valid.firstName, data.valid.lastName, data.valid.postalCode)
          .clickContinue();
        CheckoutPage.clickFinish();
        CheckoutPage.assertOnCompletePage()
          .clickBackToProducts();
        InventoryPage.assertOnInventoryPage();
      });
    });
  });

  context('Negative / Edge Cases', () => {
    it('should show error when first name is missing', () => {
      cy.fixture('ui/checkout').then((data) => {
        CheckoutPage.fillInfo(data.missingFirstName.firstName, data.missingFirstName.lastName, data.missingFirstName.postalCode)
          .clickContinue();
        CheckoutPage.assertErrorMessage('First Name is required');
      });
    });

    it('should show error when last name is missing', () => {
      cy.fixture('ui/checkout').then((data) => {
        CheckoutPage.fillInfo(data.missingLastName.firstName, data.missingLastName.lastName, data.missingLastName.postalCode)
          .clickContinue();
        CheckoutPage.assertErrorMessage('Last Name is required');
      });
    });

    it('should show error when postal code is missing', () => {
      cy.fixture('ui/checkout').then((data) => {
        CheckoutPage.fillInfo(data.missingPostalCode.firstName, data.missingPostalCode.lastName, data.missingPostalCode.postalCode)
          .clickContinue();
        CheckoutPage.assertErrorMessage('Postal Code is required');
      });
    });
  });
});
