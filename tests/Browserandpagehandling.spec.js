import { test, expect } from '../fixtures/index.js';
import { LoginPage } from '../pages/loginPage.js';
import { users } from '../test-data/users.js';

test('two contexts do not share state', async ({ browser }) => {
  const context1 = await browser.newContext({ baseURL: 'https://www.saucedemo.com' });
  const context2 = await browser.newContext({ baseURL: 'https://www.saucedemo.com' });
  const page1 = await context1.newPage();
  const page2 = await context2.newPage();

  // one page object per page
  const loginPage1 = new LoginPage(page1);
  const loginPage2 = new LoginPage(page2);

  await loginPage1.goto();
  await loginPage1.login(users.standard.username, users.standard.password);

  await loginPage2.goto();
  await loginPage2.login(users.problem.username, users.problem.password);

  await page1.getByTestId('add-to-cart-sauce-labs-bike-light').click();
  await expect(page1.locator('.shopping_cart_badge')).toHaveText('1');

  // user 2 is a separate session, so there is no badge
  await expect(page2.locator('.shopping_cart_badge')).toHaveCount(0);

  await context1.close();
  await context2.close();
});