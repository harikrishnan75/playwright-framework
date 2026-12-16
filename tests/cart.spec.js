import { test, expect } from '../fixtures/index.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/inventory.html');   // already logged in by the saved login
});

test('Add item to the cart', { tag: '@smoke' }, async ({ page }) => {
  // Find the product card
  const item = page.locator('.inventory_item', { hasText: 'Sauce Labs Bike Light' });

  // Verify before clicking
  await expect(item).toHaveCount(1);
  await expect(item.locator('.inventory_item_name')).toHaveText('Sauce Labs Bike Light');
  await expect(item.getByRole('button', { name: 'Add to cart' })).toBeVisible();

  // Click Add to cart
  await item.getByRole('button', { name: 'Add to cart' }).click();

  // Verify it was added
  await expect(item.getByRole('button', { name: 'Remove' })).toBeVisible();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});