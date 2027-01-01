import { test, expect } from '@playwright/test';

function currencyToNumber(value) {
  return Number(value.replace(/[^0-9.-]/g, '').trim());
}

test('adds a catalogue book to the bag and verifies totals', async ({ page }) => {
  await page.goto('/books/');

  const firstBook = page.locator('[data-cy="book-card"]').first();
  await expect(firstBook).toBeVisible();

  await firstBook.locator('a').first().click();
  await expect(page).toHaveURL(/\/books\/\d+\//);

  const unitPrice = currencyToNumber(
    await page.locator('[data-cy="book-detail-price"]').textContent()
  );

  await page.locator('[data-cy="add-to-bag"]').click();
  await expect(page).toHaveURL(/\/books\/\d+\//);
  await expect(page.locator('[data-cy="bag-link"]')).toHaveAttribute('data-bag-count', '1');

  await page.goto('/bag/');
  await expect(page.locator('[data-cy="bag-item"]')).toHaveCount(1);

  const subtotal = currencyToNumber(
    await page.locator('[data-cy="bag-subtotal"]').textContent()
  );
  const bagTotal = currencyToNumber(
    await page.locator('[data-cy="bag-total"]').textContent()
  );
  const delivery = currencyToNumber(
    await page.locator('[data-cy="delivery-total"]').textContent()
  );
  const grandTotal = currencyToNumber(
    await page.locator('[data-cy="grand-total"]').textContent()
  );

  expect(subtotal).toBeCloseTo(unitPrice, 2);
  expect(bagTotal).toBeCloseTo(subtotal, 2);
  expect(delivery).toBeCloseTo(subtotal < 50 ? subtotal * 0.10 : 0, 2);
  expect(grandTotal).toBeCloseTo(subtotal + delivery, 2);
});

test('updates an added book quantity and recalculates totals', async ({ page }) => {
  await page.goto('/books/');
  await page.locator('[data-cy="book-card"] a').first().click();

  const unitPrice = currencyToNumber(
    await page.locator('[data-cy="book-detail-price"]').textContent()
  );

  await page.locator('[data-cy="quantity-input"]').fill('2');
  await page.locator('[data-cy="add-to-bag"]').click();
  await page.goto('/bag/');

  await expect(page.locator('[data-cy="bag-quantity"]')).toHaveValue('2');
  await expect(page.locator('[data-cy="bag-subtotal"]')).toContainText(
    `$${(unitPrice * 2).toFixed(2)}`
  );

  await page.locator('[data-cy="bag-quantity"]').fill('1');
  await page.locator('[data-cy="update-bag-item"]').click();
  await expect(page).toHaveURL(/\/bag\/$/);
  await expect(page.locator('[data-cy="bag-quantity"]')).toHaveValue('1');
});

test('setting bag quantity to zero removes the item and shows empty state', async ({ page }) => {
  await page.goto('/bag/');
  await expect(page.locator('[data-cy="empty-bag"]')).toBeVisible();

  await page.goto('/books/');
  await page.locator('[data-cy="book-card"] a').first().click();
  await page.locator('[data-cy="add-to-bag"]').click();
  await page.goto('/bag/');

  await page.locator('[data-cy="bag-quantity"]').fill('0');
  await page.locator('[data-cy="update-bag-item"]').click();

  await expect(page).toHaveURL(/\/bag\/$/);
  await expect(page.locator('[data-cy="empty-bag"]')).toBeVisible();
  await expect(page.locator('[data-cy="bag-link"]')).toHaveAttribute('data-bag-count', '0');
});
