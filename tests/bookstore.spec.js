import {test,expect} from '@playwright/test';
test('SCRUM-10 catalogue loads',async({page})=>{
 await page.goto('/books/');
 await expect(page.locator('[data-cy="books-container"]')).toBeVisible();
 await expect(page.locator('[data-cy="book-card"]').first()).toBeVisible();
});
test('SCRUM-11 book details opens',async({page})=>{
 await page.goto('/books/');
 const book=page.locator('[data-cy="book-card"] a').first();
 await expect(book).toBeVisible();
 await book.click();
 await expect(page).toHaveURL(/\/books\/\d+\//);
});

test('catalogue sorts books by ascending price', async ({ page }) => {
  await page.goto('/books/');
  await page.locator('[data-cy="sort-selector"]').selectOption('price_asc');
  await expect(page).toHaveURL(/sort=price&direction=asc/);
  await expect(page.locator('[data-cy="book-price"]').first()).toBeVisible();

  const prices = await page.locator('[data-cy="book-price"]').allTextContents();
  const numericPrices = prices.map(price => Number(price.replace('$', '').trim()));

  expect(numericPrices.length).toBeGreaterThan(1);
  expect(numericPrices).toEqual([...numericPrices].sort((a, b) => a - b));
});

test('catalogue sorts books by descending price', async ({ page }) => {
  await page.goto('/books/');
  await page.locator('[data-cy="sort-selector"]').selectOption('price_desc');
  await expect(page).toHaveURL(/sort=price&direction=desc/);
  await expect(page.locator('[data-cy="book-price"]').first()).toBeVisible();

  const prices = await page.locator('[data-cy="book-price"]').allTextContents();
  const numericPrices = prices.map(price => Number(price.replace('$', '').trim()));

  expect(numericPrices.length).toBeGreaterThan(1);
  expect(numericPrices).toEqual([...numericPrices].sort((a, b) => b - a));
});
