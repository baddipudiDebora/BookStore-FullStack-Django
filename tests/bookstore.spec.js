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
