import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { VaultObjectApi } from '../../support/api/VaultObjectApi';

let postResponse;

When('I send an unauthenticated POST request to the books API endpoint', () => {
  cy.fixture('vault/catalog.json').then((catalog) => {
    VaultObjectApi.books.create(catalog.book).then((response) => {
      postResponse = response;
    });
  });
});

Then('the POST API response status should be {int}', (statusCode) => {
  cy.then(() => {
    expect(postResponse.status).to.equal(statusCode);
  });
});

Then('the POST API response should require superuser access', () => {
  cy.then(() => {
    const responseBody = typeof postResponse.body === 'string'
      ? JSON.parse(postResponse.body)
      : postResponse.body;
    expect(responseBody.detail).to.equal('Superuser access required.');
  });
});
