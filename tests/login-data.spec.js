import { test, expect } from '../fixtures/index.js';

// test.use({ storageState: { cookies: [], origins: [] } });   // start logged out

const validUsers = [
  'standard_user',
  'problem_user',
  'performance_glitch_user',
  'visual_user',
];

for (const username of validUsers) {
  test(`${username} can log in`, async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(username, 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
  });
}