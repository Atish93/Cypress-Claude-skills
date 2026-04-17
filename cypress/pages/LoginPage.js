class LoginPage {
  selectors = {
    usernameInput: '[data-test="username"]',
    passwordInput: '[data-test="password"]',
    loginButton: '[data-test="login-button"]',
    errorMessage: '[data-test="error"]',
  };

  visit() {
    cy.visit('/');
    return this;
  }

  enterUsername(username) {
    cy.get(this.selectors.usernameInput).clear().type(username);
    return this;
  }

  enterPassword(password) {
    cy.get(this.selectors.passwordInput).clear().type(password);
    return this;
  }

  clickLogin() {
    cy.get(this.selectors.loginButton).click();
    return this;
  }

  login(username, password) {
    return this.visit().enterUsername(username).enterPassword(password).clickLogin();
  }

  getErrorMessage() {
    return cy.get(this.selectors.errorMessage);
  }

  assertErrorMessage(message) {
    this.getErrorMessage().should('be.visible').and('contain.text', message);
    return this;
  }
}

module.exports = new LoginPage();
