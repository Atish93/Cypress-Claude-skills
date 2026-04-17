import LoginPage from '../../../pages/LoginPage';
import ProductsPage from '../../../pages/ProductsPage';

describe('Login Page - UI Tests', () => {
  beforeEach(() => {
    LoginPage.visit();
  });

  context('Valid Login', () => {
    it('should login successfully with standard_user', function () {
      cy.fixture('ui/users').then((users) => {
        LoginPage.enterUsername(users.standard.username)
          .enterPassword(users.standard.password)
          .clickLogin();

        ProductsPage.assertOnProductsPage();
      });
    });

    it('should login using cy.login custom command', function () {
      cy.fixture('ui/users').then((users) => {
        cy.login(users.standard.username, users.standard.password);
        ProductsPage.assertOnProductsPage();
      });
    });
  });

  context('Invalid Login', () => {
    it('should show error for invalid credentials', function () {
      cy.fixture('ui/users').then((users) => {
        LoginPage.enterUsername(users.invalid.username)
          .enterPassword(users.invalid.password)
          .clickLogin();

        LoginPage.assertErrorMessage(
          'Username and password do not match any user in this service'
        );
      });
    });

    it('should show error for locked out user', function () {
      cy.fixture('ui/users').then((users) => {
        LoginPage.enterUsername(users.locked.username)
          .enterPassword(users.locked.password)
          .clickLogin();

        LoginPage.assertErrorMessage('Sorry, this user has been locked out');
      });
    });

    it('should show error when username is empty', () => {
      LoginPage.enterPassword('secret_sauce').clickLogin();
      LoginPage.assertErrorMessage('Username is required');
    });

    it('should show error when password is empty', () => {
      LoginPage.enterUsername('standard_user').clickLogin();
      LoginPage.assertErrorMessage('Password is required');
    });
  });

  context('Login Page UI', () => {
    it('should display all login page elements', () => {
      cy.get('[data-test="username"]').should('be.visible');
      cy.get('[data-test="password"]').should('be.visible');
      cy.get('[data-test="login-button"]').should('be.visible');
    });
  });
});
