import { BasePage } from './BasePage';
import { PageLocators } from '../../support/locators/PageLocators';

export class BagPage extends BasePage {
  selectors = PageLocators.bag;

  visitBag() {
    this.visit('/bag/');
  }

  verifyBagCount(count) {
    cy.get(this.selectors.link).should('have.attr', 'data-bag-count', String(count));
  }

  verifyItemCount(count) {
    cy.get(this.selectors.item).should('have.length', count);
  }

  getSubtotal() {
    return cy.get(this.selectors.subtotal).invoke('text').then((text) => {
      return Number(text.replace(/[^0-9.-]/g, ''));
    });
  }

  getBagTotal() {
    return cy.get(this.selectors.bagTotal).invoke('text').then((text) => {
      return Number(text.replace(/[^0-9.-]/g, ''));
    });
  }

  getDelivery() {
    return cy.get(this.selectors.delivery).invoke('text').then((text) => {
      return Number(text.replace(/[^0-9.-]/g, ''));
    });
  }

  getGrandTotal() {
    return cy.get(this.selectors.grandTotal).invoke('text').then((text) => {
      return Number(text.replace(/[^0-9.-]/g, ''));
    });
  }

  removeFirstItem() {
    cy.get(this.selectors.remove).first().click();
  }

  verifyEmpty() {
    cy.get(this.selectors.empty).should('be.visible');
  }
}
