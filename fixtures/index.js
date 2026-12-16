import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { checkoutPage } from '../pages/CheckoutPage.js';
const API = 'https://restful-booker.herokuapp.com';

export const test = base.extend({  //base.extend is adding our own fixture or builed the Objects like loginpage from LoginPage class
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  checkout_Page: async ({page}, use )=>{
     await use (new checkoutPage(page));
  },
 booking: async ({ request }, use) => {
  // 1. SETUP: create a booking
  const res = await request.post(`${API}/booking`, {
    data: {
      firstname: 'Hari',
      lastname: 'Krishnan',
      totalprice: 100,
      depositpaid: true,
      bookingdates: { checkin: '2026-12-20', checkout: '2026-12-25' },
    },
  });
  const created = await res.json();

  // 2. HAND OVER: the test runs here
  await use(created);

  // 3. CLEANUP: log in as admin, then delete
  const auth = await request.post(`${API}/auth`, {
    data: { username: 'admin', password: 'password123' },
  });
  const { token } = await auth.json();

  await request.delete(`${API}/booking/${created.bookingid}`, {
    headers: { Cookie: `token=${token}` },
  });
}

});

export { expect } from '@playwright/test';