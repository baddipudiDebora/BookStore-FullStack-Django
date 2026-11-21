export const PageLocators = {
  catalog: {
    header: 'h2.logo-font',
    container: '[data-cy="books-container"]',
    bookCard: '[data-cy="book-card"]',
    sortSelector: '[data-cy="sort-selector"]',
  },
  bookDetail: {
    title: '.product-details-left h4',
    price: '.product-details-left .lead',
    addToCartButton: '.add-to-cart-btn',
    quantityInput: 'input[name="quantity"]',
  },
};
