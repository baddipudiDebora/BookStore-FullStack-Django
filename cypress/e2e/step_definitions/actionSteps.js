import { Given, When } from '@badeball/cypress-cucumber-preprocessor';
import { BooksPage } from '../pages/BooksPage';
import { BookDetailPage } from '../pages/BookDetailPage';

const booksPage = new BooksPage();
const bookDetailPage = new BookDetailPage();

Given('the user is on the books catalog page', () => {
  booksPage.visitCatalog();
  booksPage.verifyCatalogLoaded();
});

Given('the user is on the book detail page', () => {
  booksPage.visitCatalog();
  booksPage.clickFirstBook();
  bookDetailPage.verifyDetailPageLoaded();
});

When('the user clicks on a book', () => booksPage.clickFirstBook());
When('the user clicks on the first book', () => booksPage.clickFirstBook());
When('the user clicks on book at index {int}', (index) => booksPage.clickBookByIndex(index));
When('the user sorts books by {string}', (sortOption) => booksPage.sortBy(sortOption));
When('the user adds the book to cart', () => bookDetailPage.addToCart());
When('the user adds {int} books to cart', (quantity) => bookDetailPage.addToCart(quantity));
When('the user goes back to catalog', () => bookDetailPage.goBackToCatalog());
