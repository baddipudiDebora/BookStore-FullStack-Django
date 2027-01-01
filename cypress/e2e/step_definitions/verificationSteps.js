import { Then } from '@badeball/cypress-cucumber-preprocessor';
import { BooksPage } from '../pages/BooksPage';
import { BookDetailPage } from '../pages/BookDetailPage';

const booksPage = new BooksPage();
const bookDetailPage = new BookDetailPage();

Then('the user should be on the book detail page', () => bookDetailPage.verifyDetailPageLoaded());
Then('the book detail page should be visible', () => bookDetailPage.verifyDetailPageLoaded());
Then('the user should see {int} books', (count) => booksPage.getBookCount().should('equal', count));
Then('the books should be sorted by {string}', (sortValue) => {
  booksPage.verifySortedBy(sortValue);
  if (sortValue === 'price_asc') {
    booksPage.verifyPricesSortedAscending();
  } else if (sortValue === 'price_desc') {
    booksPage.verifyPricesSortedDescending();
  }
});
Then('the book title should be visible', () => bookDetailPage.getBookTitle().should('not.be.empty'));
Then('the book price should be displayed', () => bookDetailPage.getBookPrice().should('not.be.empty'));
Then('the catalog page should be loaded', () => booksPage.verifyCatalogLoaded());
