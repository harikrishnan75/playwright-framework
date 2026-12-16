import { test, expect } from '../fixtures/index.js';

test('booking exists', async ({ request, booking }) => {
  const res = await request.get(
    `https://restful-booker.herokuapp.com/booking/${booking.bookingid}`,
    { headers: { Accept: 'application/json' } }
  );
  const saved = await res.json();
  expect(saved.firstname).toBe('Hari');
});