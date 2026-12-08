import { test as setup, expect } from '@playwright/test';
import { users } from '../test-data/users.js';

setup('save standard user login', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(users.standard.username);
  await page.getByPlaceholder('Password').fill(users.standard.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({ path: 'playwright/.auth/standard.json' });
});

//.storageState: A file holding the saved login (cookies and storage) that new contexts load.