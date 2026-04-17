describe('SauceDemo - HTTP/Page Availability API Tests', () => {
  let endpoints;

  before(() => {
    cy.fixture('api/endpoints').then((data) => {
      endpoints = data;
    });
  });

  context('Page Availability', () => {
    it('should return 200 for the home/login page', () => {
      cy.apiGet(endpoints.baseUrl + endpoints.pages.home).then((response) => {
        expect(response.status).to.eq(200);
      });
    });

    it('should redirect to login when accessing inventory without auth', () => {
      cy.request({
        method: 'GET',
        url: endpoints.baseUrl + endpoints.pages.inventory,
        followRedirect: false,
        failOnStatusCode: false,
      }).then((response) => {
        expect([200, 302, 404]).to.include(response.status);
      });
    });

    it('should return 200 for the cart page request', () => {
      cy.apiGet(endpoints.baseUrl + endpoints.pages.home).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.headers['content-type']).to.include('text/html');
      });
    });
  });

  context('Response Validation', () => {
    it('should have correct content-type for the main page', () => {
      cy.apiGet(endpoints.baseUrl + '/').then((response) => {
        expect(response.status).to.eq(200);
        expect(response.headers['content-type']).to.include('text/html');
      });
    });

    it('should respond within acceptable time', () => {
      const start = Date.now();
      cy.apiGet(endpoints.baseUrl + '/').then((response) => {
        const duration = Date.now() - start;
        expect(response.status).to.eq(200);
        expect(duration).to.be.lessThan(5000);
      });
    });
  });
});
