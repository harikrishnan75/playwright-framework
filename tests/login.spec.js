// import { LoginPage } from '../pages/loginPage';
// import { InventoryPage } from '../pages/InventoryPage';
import { users } from '../test-data/users';
import { test , expect } from '../fixtures/index.js';
import { randomCheckoutInfo } from '../utils/dataGenerater.js';

test('standard user can log in', async ({ page,loginPage }) => {
  // await loginPage.goto();
  // await loginPage.login(users.standard.username, users.standard.password);
  await page.goto('/inventory.html'); 
  await expect(page).toHaveURL(/inventory/);
});

test('Inventory test',{ tag: '@smoke' }, async({page, checkout_Page, inventoryPage, loginPage})=>{
  await page.goto('/inventory.html');                 // not loginPage.goto()
  await expect(page).toHaveURL(/inventory/);

  await inventoryPage.addItem('Sauce Labs Bike Light');
  await expect(inventoryPage.cartBadge).toHaveText('1');

  
  await page.locator('.shopping_cart_link').click();            // open cart
  await page.getByRole('button', { name: 'Checkout' }).click();
  const info = randomCheckoutInfo();
  console.log(info);   // { firstName: 'Testk3j9a1', lastName: 'Userp0x2zq', postalCode: '48213' }
  await checkout_Page.checkoutform(info.firstName, info.lastName, info.postalCode);

  await expect(page).toHaveURL(/checkout-step-two/);
  






});