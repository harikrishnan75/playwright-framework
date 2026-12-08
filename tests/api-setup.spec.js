import { test, expect } from '@playwright/test';

test('create a booking through the API', async ({ request }) => {
  const response = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: {
      firstname: 'Hari',
      lastname: 'Krishnan',
      totalprice: 100,
      depositpaid: true,
      bookingdates: { checkin: '2026-12-20', checkout: '2026-12-25' },
    },
  });

  expect(response.ok()).toBeTruthy();          // status 200
  const body = await response.json();
  console.log("ID is ",body.bookingid);                 // the new booking's id
  expect(body.booking.firstname).toBe('Hari');

  const id = body.bookingid;

const getResponse = await request.get(`https://restful-booker.herokuapp.com/booking/${id}`, {
  headers: { Accept: 'application/json' },
});

const saved = await getResponse.json();
console.log(saved);

expect(saved.firstname).toBe('Hari');
expect(saved.lastname).toBe('Krishnan');
});
