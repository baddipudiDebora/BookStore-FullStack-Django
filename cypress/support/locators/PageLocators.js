export const PageLocators = {
  catalog: {
    header: 'h2.logo-font',
    container: '[data-cy="books-container"]',
    bookCard: '[data-cy="book-card"]',
    sortSelector: '[data-cy="sort-selector"]',
  },
  bookDetail: {
    title: '.book-details-container > p.mb-0',
    price: '[data-cy="book-detail-price"]',
    addToCartButton: '[data-cy="add-to-bag"]',
    quantityInput: '[data-cy="quantity-input"]',
  },
  bag: {
    link: '[data-cy="bag-link"]',
    item: '[data-cy="bag-item"]',
    quantity: '[data-cy="bag-quantity"]',
    subtotal: '[data-cy="bag-subtotal"]',
    bagTotal: '[data-cy="bag-total"]',
    delivery: '[data-cy="delivery-total"]',
    grandTotal: '[data-cy="grand-total"]',
    update: '[data-cy="update-bag-item"]',
    remove: '[data-cy="remove-bag-item"]',
    empty: '[data-cy="empty-bag"]',
  },
};
