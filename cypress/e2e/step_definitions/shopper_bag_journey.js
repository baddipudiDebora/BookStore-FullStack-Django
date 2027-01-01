import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { BooksPage } from '../pages/BooksPage';
import { BookDetailPage } from '../pages/BookDetailPage';
import { BagPage } from '../pages/BagPage';

const booksPage = new BooksPage();
const bookDetailPage = new BookDetailPage();
const bagPage = new BagPage();

Given('I open the first catalogue book', () => {
  booksPage.visitCatalog();
  booksPage.clickFirstBook();
  bookDetailPage.verifyDetailPageLoaded();
});

When('I sort books by {string}', (sortValue) => {
  booksPage.sortBy(sortValue);
});

When('I open the first sorted book', () => {
  booksPage.clickFirstBook();
  bookDetailPage.verifyDetailPageLoaded();
});

When('I add {int} books to bag', (quantity) => {
  bookDetailPage.addToCart(quantity);
});

Then('the bag count should be {int}', (count) => {
  bagPage.verifyBagCount(count);
});

When('I open the shopping bag', () => {
  bagPage.visitBag();
});

Then('the bag should contain {int} item', (count) => {
  bagPage.verifyItemCount(count);
});

Then('the bag subtotal, delivery, and grand total should be consistent', () => {
  bagPage.getSubtotal().then((subtotal) => {
    bagPage.getBagTotal().should((bagTotal) => {
      expect(bagTotal).to.equal(subtotal);
    });

    bagPage.getDelivery().then((delivery) => {
      const expectedDelivery = subtotal < 50 ? Number((subtotal * 0.10).toFixed(2)) : 0;
      expect(delivery).to.equal(expectedDelivery);

      bagPage.getGrandTotal().should((grandTotal) => {
        expect(grandTotal).to.equal(Number((subtotal + delivery).toFixed(2)));
      });
    });
  });
});

When('I remove the first bag item', () => {
  bagPage.removeFirstItem();
});

Then('the shopping bag should be empty', () => {
  cy.url().should('include', '/bag/');
  bagPage.verifyEmpty();
  bagPage.verifyBagCount(0);
});
